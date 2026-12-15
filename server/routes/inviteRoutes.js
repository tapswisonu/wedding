import { Router } from 'express';
import Guest from '../models/Guest.js';
import { isValidTokenFormat } from '../utils/sanitize.js';

const router = Router();

/**
 * Resolves a personalized invitation by unique token and increments visit stats.
 */
router.get('/:token', async (req, res) => {
  try {
    const rawToken = (req.params.token || '').trim().toLowerCase();
    if (!isValidTokenFormat(rawToken)) {
      return res.status(404).json({
        ok: false,
        error: 'Invitation link is invalid or has expired.',
      });
    }

    const shouldTrack = req.query.track !== '0';

    const guest = shouldTrack
      ? await Guest.findOneAndUpdate(
          { token: rawToken },
          {
            $inc: { visitCount: 1 },
            $set: { lastVisitedAt: new Date() },
          },
          { returnDocument: 'after' },
        )
      : await Guest.findOne({ token: rawToken });

    if (!guest) {
      return res.status(404).json({
        ok: false,
        error: 'Invitation link is invalid or has expired.',
      });
    }

    return res.json({
      ok: true,
      guest: guest.toSafeJSON(),
    });
  } catch (error) {
    console.error('Error resolving invite token:', error);
    return res.status(500).json({
      ok: false,
      error: 'Unable to load invitation right now. Please try again shortly.',
    });
  }
});

export default router;
