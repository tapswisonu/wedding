const tokenResolutionCache = new Map();

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

/**
 * Resolves a personalized invite token once per page load (prevents React StrictMode double-counting).
 */
export function fetchGuestByToken(token) {
  const normalized = (token || '').trim().toLowerCase();
  if (!normalized) {
    return Promise.resolve({
      ok: false,
      status: 404,
      error: 'Invitation link is invalid or has expired.',
    });
  }

  if (tokenResolutionCache.has(normalized)) {
    return tokenResolutionCache.get(normalized);
  }

  const requestPromise = fetch(`/api/invites/${encodeURIComponent(normalized)}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })
    .then(async (response) => {
      const data = await parseJsonSafe(response);
      if (!response.ok) {
        return {
          ok: false,
          status: response.status,
          error: data.error || 'Invitation link is invalid or has expired.',
        };
      }
      return {
        ok: true,
        guest: data.guest,
      };
    })
    .catch(() => {
      tokenResolutionCache.delete(normalized);
      return {
        ok: false,
        status: 500,
        error: 'Unable to verify invitation link right now. Please check your connection.',
      };
    });

  tokenResolutionCache.set(normalized, requestPromise);
  return requestPromise;
}

export async function checkAdminSession() {
  const response = await fetch('/api/admin/me', {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
  return response.ok;
}

export async function loginAdmin(password) {
  const response = await fetch('/api/admin/login', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new Error(data.error || 'Login failed.');
  }
  return data;
}

export async function logoutAdmin() {
  await fetch('/api/admin/logout', {
    method: 'POST',
    credentials: 'include',
  });
}

export async function fetchAdminGuests(search = '') {
  const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
  const response = await fetch(`/api/admin/guests${query}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const err = new Error(data.error || 'Failed to fetch guests.');
    err.status = response.status;
    throw err;
  }
  return data;
}

export async function createAdminGuest(name) {
  const response = await fetch('/api/admin/guests', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const err = new Error(data.error || 'Failed to create guest invitation.');
    err.status = response.status;
    throw err;
  }
  return data.guest;
}

export async function updateAdminGuest(id, name) {
  const response = await fetch(`/api/admin/guests/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const err = new Error(data.error || 'Failed to update guest.');
    err.status = response.status;
    throw err;
  }
  return data.guest;
}

export async function deleteAdminGuest(id) {
  const response = await fetch(`/api/admin/guests/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'include',
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const err = new Error(data.error || 'Failed to delete guest.');
    err.status = response.status;
    throw err;
  }
  return data;
}
