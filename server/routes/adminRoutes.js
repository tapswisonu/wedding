import { Router } from 'express';
import mongoose from 'mongoose';
import Guest from '../models/Guest.js';
import {
  checkLoginRateLimit,
  clearAdminSessionCookie,
  clearFailedLogins,
  createSessionToken,
  extractTokenFromRequest,
  recordFailedLogin,
  requireAdmin,
  setAdminSessionCookie,
  verifyAdminPassword,
  verifySessionToken,
} from '../utils/auth.js';
import {
  escapeRegex,
  generateInviteToken,
  validateGuestName,
} from '../utils/sanitize.js';

const router = Router();

function getClientIp(req) {
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

router.post('/login', (req, res) => {
  const ip = getClientIp(req);
  const limit = checkLoginRateLimit(ip);
  if (limit.blocked) {
    return res.status(429).json({
      ok: false,
      error: `Too many failed attempts. Please wait ${limit.retryAfterSec} seconds.`,
    });
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!verifyAdminPassword(password)) {
    recordFailedLogin(ip);
    return res.status(401).json({
      ok: false,
      error: 'Incorrect admin password.',
    });
  }

  clearFailedLogins(ip);
  const token = createSessionToken();
  setAdminSessionCookie(res, token);

  return res.json({
    ok: true,
    authenticated: true,
  });
});

router.post('/logout', (_req, res) => {
  clearAdminSessionCookie(res);
  return res.json({ ok: true, authenticated: false });
});

router.get('/me', (req, res) => {
  const token = extractTokenFromRequest(req);
  const authenticated = verifySessionToken(token);
  if (!authenticated) {
    return res.status(401).json({ ok: false, authenticated: false });
  }
  return res.json({ ok: true, authenticated: true });
});

router.use(requireAdmin);

router.get('/guests', async (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const filter = {};

    if (search) {
      const pattern = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ name: pattern }, { token: pattern }];
    }

    const [guests, allSummary] = await Promise.all([
      Guest.find(filter).sort({ createdAt: -1 }).lean(),
      Guest.aggregate([
        {
          $group: {
            _id: null,
            totalGuests: { $sum: 1 },
            totalVisits: { $sum: '$visitCount' },
            visitedGuests: {
              $sum: {
                $cond: [{ $gt: ['$visitCount', 0] }, 1, 0],
              },
            },
          },
        },
      ]),
    ]);

    const summary = allSummary[0] || {
      totalGuests: 0,
      totalVisits: 0,
      visitedGuests: 0,
    };

    return res.json({
      ok: true,
      guests: guests.map((doc) => ({
        id: doc._id.toString(),
        guestId: doc.guestId,
        name: doc.name,
        token: doc.token,
        visitCount: doc.visitCount ?? 0,
        lastVisitedAt: doc.lastVisitedAt ?? null,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      })),
      stats: {
        totalGuests: summary.totalGuests,
        totalVisits: summary.totalVisits,
        visitedGuests: summary.visitedGuests,
      },
    });
  } catch (error) {
    console.error('Error listing guests:', error);
    return res.status(500).json({ ok: false, error: 'Failed to load guest invitations.' });
  }
});

router.post('/guests', async (req, res) => {
  try {
    const validation = validateGuestName(req.body?.name);
    if (!validation.valid) {
      return res.status(400).json({ ok: false, error: validation.error });
    }

    let created = null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const token = generateInviteToken();
      try {
        created = await Guest.create({
          name: validation.name,
          token,
        });
        break;
      } catch (err) {
        if (err?.code === 11000) {
          continue;
        }
        throw err;
      }
    }

    if (!created) {
      return res.status(500).json({ ok: false, error: 'Could not generate a unique token. Please retry.' });
    }

    return res.status(201).json({
      ok: true,
      guest: created.toSafeJSON(),
    });
  } catch (error) {
    console.error('Error creating guest:', error);
    return res.status(500).json({ ok: false, error: 'Failed to create guest invitation.' });
  }
});

function buildIdFilter(idParam) {
  if (mongoose.Types.ObjectId.isValid(idParam)) {
    return { $or: [{ _id: idParam }, { guestId: idParam }] };
  }
  return { guestId: idParam };
}

router.patch('/guests/:id', async (req, res) => {
  try {
    const validation = validateGuestName(req.body?.name);
    if (!validation.valid) {
      return res.status(400).json({ ok: false, error: validation.error });
    }

    const updated = await Guest.findOneAndUpdate(
      buildIdFilter(req.params.id),
      { $set: { name: validation.name } },
      { returnDocument: 'after', runValidators: true },
    );

    if (!updated) {
      return res.status(404).json({ ok: false, error: 'Guest record not found.' });
    }

    return res.json({
      ok: true,
      guest: updated.toSafeJSON(),
    });
  } catch (error) {
    console.error('Error updating guest:', error);
    return res.status(500).json({ ok: false, error: 'Failed to update guest.' });
  }
});

router.delete('/guests/:id', async (req, res) => {
  try {
    const deleted = await Guest.findOneAndDelete(buildIdFilter(req.params.id));
    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'Guest record not found.' });
    }

    return res.json({
      ok: true,
      deletedId: deleted._id.toString(),
    });
  } catch (error) {
    console.error('Error deleting guest:', error);
    return res.status(500).json({ ok: false, error: 'Failed to delete guest.' });
  }
});

export default router;
