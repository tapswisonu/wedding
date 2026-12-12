const STORAGE_KEY = 'swapnil_tapswi_rsvps_v1';

/**
 * Validates RSVP form inputs and returns an errors map in Hindi.
 */
export function validateRsvpPayload(form) {
  const errors = {};
  const name = (form.name || '').trim();
  const phone = (form.phone || '').replace(/[\s()-]/g, '');
  const guests = Number(form.guests);

  if (!name || name.length < 2) {
    errors.name = 'कृपया अपना पूरा नाम दर्ज करें (कम से कम २ अक्षर)।';
  }

  if (!phone || !/^\+?\d{10,15}$/.test(phone)) {
    errors.phone = 'कृपया १० से १५ अंकों का मान्य मोबाइल नंबर दर्ज करें।';
  }

  if (!form.attendance || !['accept', 'decline'].includes(form.attendance)) {
    errors.attendance = 'कृपया अपनी उपस्थिति की पुष्टि चुनें।';
  }

  if (form.attendance === 'accept' && (!Number.isFinite(guests) || guests < 1 || guests > 10)) {
    errors.guests = 'कृपया १ से १० के बीच अतिथियों की संख्या चुनें।';
  }

  return errors;
}

/**
 * Submits RSVP to configured API endpoint (`VITE_RSVP_API_URL`) if present,
 * or stores locally with realistic async handling for seamless frontend readiness.
 */
export async function submitRsvp(form) {
  const payload = {
    name: form.name.trim(),
    phone: form.phone.trim(),
    guests: form.attendance === 'accept' ? Number(form.guests) : 0,
    attendance: form.attendance,
    message: (form.message || '').trim(),
    submittedAt: new Date().toISOString(),
  };

  const apiUrl = import.meta.env.VITE_RSVP_API_URL;

  if (apiUrl) {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`RSVP request failed with status ${response.status}`);
    }

    return await response.json();
  }

  await new Promise((resolve) => setTimeout(resolve, 650));

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    existing.push({ id: crypto.randomUUID?.() || Date.now().toString(), ...payload });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }

  return { ok: true, mode: 'local', data: payload };
}
