import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Link2,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import {
  checkAdminSession,
  createAdminGuest,
  deleteAdminGuest,
  fetchAdminGuests,
  loginAdmin,
  logoutAdmin,
  updateAdminGuest,
} from '../services/inviteService';
import {
  buildInviteUrl,
  buildWhatsAppShareHref,
  buildWhatsAppShareMessage,
  sanitizeClientGuestName,
} from '../utils/guestUtils';

function formatDateTime(value) {
  if (!value) return 'Never visited';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Never visited';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDateShort(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function AdminPanel() {
  const [authChecking, setAuthChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [guests, setGuests] = useState([]);
  const [stats, setStats] = useState({ totalGuests: 0, totalVisits: 0, visitedGuests: 0 });
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const [newGuestName, setNewGuestName] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [latestGuest, setLatestGuest] = useState(null);

  const [copiedId, setCopiedId] = useState('');
  const [editingId, setEditingId] = useState('');
  const [editingName, setEditingName] = useState('');
  const [editBusy, setEditBusy] = useState(false);
  const [editError, setEditError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');
  const [deleteBusyId, setDeleteBusyId] = useState('');

  const loadGuests = useCallback(async (search = '') => {
    setListLoading(true);
    setListError('');
    try {
      const data = await fetchAdminGuests(search);
      setGuests(data.guests || []);
      setStats(data.stats || { totalGuests: 0, totalVisits: 0, visitedGuests: 0 });
    } catch (err) {
      if (err.status === 401) {
        setAuthenticated(false);
      } else {
        setListError(err.message || 'Could not load guest list.');
      }
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    checkAdminSession()
      .then((ok) => {
        if (!active) return;
        setAuthenticated(ok);
      })
      .catch(() => {
        if (!active) return;
        setAuthenticated(false);
      })
      .finally(() => {
        if (active) setAuthChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!authenticated) return undefined;
    const timer = setTimeout(() => {
      loadGuests(searchInput);
    }, 220);
    return () => clearTimeout(timer);
  }, [authenticated, searchInput, loadGuests]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!password.trim()) {
      setLoginError('Please enter your admin password.');
      return;
    }

    setLoginBusy(true);
    try {
      await loginAdmin(password);
      setPassword('');
      setAuthenticated(true);
    } catch (err) {
      setLoginError(err.message || 'Invalid admin password.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
    setGuests([]);
    setLatestGuest(null);
  };

  const handleCreateGuest = async (e) => {
    e.preventDefault();
    setCreateError('');
    const sanitized = sanitizeClientGuestName(newGuestName);
    if (!sanitized) {
      setCreateError('Please enter a valid guest name (2–80 characters).');
      return;
    }

    setCreating(true);
    try {
      const created = await createAdminGuest(sanitized);
      setLatestGuest(created);
      setNewGuestName('');
      await loadGuests(searchInput);
    } catch (err) {
      if (err.status === 401) {
        setAuthenticated(false);
      } else {
        setCreateError(err.message || 'Failed to generate invitation link.');
      }
    } finally {
      setCreating(false);
    }
  };

  const copyText = async (text, marker) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(marker);
      setTimeout(() => {
        setCopiedId((current) => (current === marker ? '' : current));
      }, 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const startEdit = (guest) => {
    setEditingId(guest.id);
    setEditingName(guest.name);
    setEditError('');
    setConfirmDeleteId('');
  };

  const cancelEdit = () => {
    setEditingId('');
    setEditingName('');
    setEditError('');
  };

  const saveEdit = async (id) => {
    const sanitized = sanitizeClientGuestName(editingName);
    if (!sanitized) {
      setEditError('Guest name must be 2–80 valid characters.');
      return;
    }

    setEditBusy(true);
    setEditError('');
    try {
      const updated = await updateAdminGuest(id, sanitized);
      setGuests((prev) => prev.map((g) => (g.id === id ? updated : g)));
      if (latestGuest?.id === id) {
        setLatestGuest(updated);
      }
      cancelEdit();
    } catch (err) {
      if (err.status === 401) {
        setAuthenticated(false);
      } else {
        setEditError(err.message || 'Could not update guest.');
      }
    } finally {
      setEditBusy(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleteBusyId(id);
    try {
      await deleteAdminGuest(id);
      if (latestGuest?.id === id) {
        setLatestGuest(null);
      }
      setConfirmDeleteId('');
      await loadGuests(searchInput);
    } catch (err) {
      if (err.status === 401) {
        setAuthenticated(false);
      } else {
        setListError(err.message || 'Failed to delete guest.');
      }
    } finally {
      setDeleteBusyId('');
    }
  };

  const latestInviteUrl = useMemo(
    () => (latestGuest ? buildInviteUrl(latestGuest.token) : ''),
    [latestGuest],
  );

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F3E9] text-[#711F2C]">
        <div className="flex items-center gap-3 font-serif text-base">
          <Loader2 className="w-5 h-5 animate-spin text-[#C5A46D]" />
          <span>Verifying admin session...</span>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-10 damask-backdrop">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-[460px] rounded-2xl shadow-[0_26px_60px_rgba(67,16,24,0.22)] border border-[#C5A46D]/60 overflow-hidden"
        >
          <img
            src="/assets/welcome-card-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          />
          <div
            className="pointer-events-none absolute inset-x-[12%] inset-y-[13%] rounded-2xl bg-[#F8F2E6]/60 backdrop-blur-[0.5px]"
            aria-hidden="true"
          />

          <div className="relative z-10 px-10 py-14 sm:px-12 sm:py-16 text-center">
            <img
              src="/assets/ganesha-emblem.webp"
              alt="श्री गणेशाय नमः"
              className="w-12 h-auto mx-auto mb-3"
            />
            <div className="w-11 h-11 mx-auto rounded-full bg-[#711F2C]/10 border border-[#C5A46D]/60 flex items-center justify-center text-[#711F2C] mb-3">
              <Lock className="w-5 h-5" />
            </div>

            <h1 className="font-display text-3xl text-[#711F2C]">Admin Panel</h1>
            <p className="mt-1 text-xs sm:text-sm text-[#755C48]">
              {COUPLE.groom} &amp; {COUPLE.bride} — Personalized Invitation Manager
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#711F2C] mb-1.5"
                >
                  Admin Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-[#C5A46D]/60 bg-[#FDF8F4] px-4 py-3 pr-11 text-sm text-[#55402E] placeholder:text-[#755C48]/50 focus:outline-none focus:border-[#711F2C] focus:ring-2 focus:ring-[#C5A46D]/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#755C48] hover:text-[#711F2C] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <p
                  role="alert"
                  className="text-xs sm:text-sm text-[#991B1B] bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                >
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loginBusy}
                className="w-full py-3 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-sm font-medium hover:bg-[#53141E] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {loginBusy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In to Admin Panel</span>
                )}
              </button>
            </form>

            <a
              href="/"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-serif text-[#711F2C] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Wedding Website
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F3E9] text-[#55402E]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#C5A46D]/35 bg-[#FDF8F4]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/assets/ganesha-emblem.webp"
              alt="श्री गणेशाय नमः"
              className="w-8 h-auto"
            />
            <div>
              <h1 className="font-display text-xl sm:text-2xl text-[#711F2C] leading-tight">
                Invitation Link Generator
              </h1>
              <p className="text-xs text-[#755C48]">
                {COUPLE.groom} &amp; {COUPLE.bride} • Personalized Guest Invites
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C5A46D]/60 text-xs sm:text-sm font-serif text-[#711F2C] hover:bg-[#711F2C]/5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
            </a>

            <button
              type="button"
              onClick={() => loadGuests(searchInput)}
              disabled={listLoading}
              aria-label="Refresh guest list"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C5A46D]/60 text-xs sm:text-sm font-serif text-[#711F2C] hover:bg-[#711F2C]/5 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${listLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#711F2C] text-[#F8F3E9] text-xs sm:text-sm font-serif hover:bg-[#53141E] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#FDF8F4] border border-[#C5A46D]/45 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#755C48]">
              <span>Generated Invites</span>
              <Users className="w-4 h-4 text-[#C5A46D]" />
            </div>
            <p className="mt-2 font-display text-3xl text-[#711F2C]">{stats.totalGuests}</p>
          </div>

          <div className="rounded-2xl bg-[#FDF8F4] border border-[#C5A46D]/45 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#755C48]">
              <span>Total Link Visits</span>
              <Sparkles className="w-4 h-4 text-[#C5A46D]" />
            </div>
            <p className="mt-2 font-display text-3xl text-[#711F2C]">{stats.totalVisits}</p>
          </div>

          <div className="rounded-2xl bg-[#FDF8F4] border border-[#C5A46D]/45 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#755C48]">
              <span>Guests Who Opened</span>
              <Link2 className="w-4 h-4 text-[#C5A46D]" />
            </div>
            <p className="mt-2 font-display text-3xl text-[#711F2C]">{stats.visitedGuests}</p>
          </div>
        </section>

        {/* Create Personalized Invite Form */}
        <section className="rounded-3xl bg-[#FDF8F4] border border-[#C5A46D]/55 p-6 sm:p-8 shadow-sm">
          <h2 className="font-display text-2xl text-[#711F2C]">
            Create Personalized Guest Link
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#755C48]">
            Enter the guest&apos;s name to generate a private token URL and a ready-to-share WhatsApp invitation.
          </p>

          <form onSubmit={handleCreateGuest} className="mt-5 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newGuestName}
              onChange={(e) => {
                setNewGuestName(e.target.value);
                if (createError) setCreateError('');
              }}
              maxLength={80}
              placeholder="e.g. Rahul Sharma or श्री राहुल शर्मा"
              className="flex-1 rounded-xl border border-[#C5A46D]/60 bg-white px-4 py-3 text-sm text-[#55402E] placeholder:text-[#755C48]/50 focus:outline-none focus:border-[#711F2C] focus:ring-2 focus:ring-[#C5A46D]/25"
            />

            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#711F2C] text-[#F8F3E9] font-serif text-sm font-medium hover:bg-[#53141E] transition-colors cursor-pointer disabled:opacity-60 shrink-0"
            >
              {creating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-[#E7CE9B]" />
                  <span>Generate Link</span>
                </>
              )}
            </button>
          </form>

          {createError && (
            <p role="alert" className="mt-3 text-xs sm:text-sm text-[#991B1B]">
              {createError}
            </p>
          )}

          {latestGuest && (
            <div className="mt-6 rounded-2xl border border-[#C5A46D]/65 bg-[#F8F3E9] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9C5530]">
                    Ready to Share
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#711F2C]">
                    {latestGuest.name}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#711F2C]/10 text-[#711F2C] font-mono text-xs">
                  Token: {latestGuest.token}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 bg-white rounded-xl border border-[#C5A46D]/40 px-3.5 py-2.5">
                <code className="text-xs sm:text-sm text-[#55402E] break-all flex-1">
                  {latestInviteUrl}
                </code>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => copyText(latestInviteUrl, `latest-link-${latestGuest.id}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#711F2C] text-[#F8F3E9] text-xs font-medium hover:bg-[#53141E] transition-colors cursor-pointer"
                >
                  {copiedId === `latest-link-${latestGuest.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E7CE9B]" />
                      <span>Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#E7CE9B]" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                <a
                  href={buildWhatsAppShareHref(latestGuest.name, latestInviteUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F7A4D] text-white text-xs font-medium hover:bg-[#175F3B] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      buildWhatsAppShareMessage(latestGuest.name, latestInviteUrl),
                      `latest-msg-${latestGuest.id}`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C5A46D]/70 text-[#711F2C] text-xs font-medium hover:bg-[#711F2C]/5 transition-colors cursor-pointer"
                >
                  {copiedId === `latest-msg-${latestGuest.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Message Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy WhatsApp Text</span>
                    </>
                  )}
                </button>

                <a
                  href={latestInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C5A46D]/70 text-[#711F2C] text-xs font-medium hover:bg-[#711F2C]/5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Invite</span>
                </a>
              </div>
            </div>
          )}
        </section>

        {/* Guest Directory */}
        <section className="rounded-3xl bg-[#FDF8F4] border border-[#C5A46D]/55 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#C5A46D]/30">
            <div>
              <h2 className="font-display text-2xl text-[#711F2C]">All Invited Guests</h2>
              <p className="text-xs text-[#755C48]">
                Manage personalized links, edit names, track visits, and share via WhatsApp.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#9C5530] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search guests by name or token..."
                className="w-full rounded-full border border-[#C5A46D]/60 bg-white pl-10 pr-4 py-2 text-sm text-[#55402E] placeholder:text-[#755C48]/50 focus:outline-none focus:border-[#711F2C]"
              />
            </div>
          </div>

          {listError && (
            <div role="alert" className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-[#991B1B]">
              {listError}
            </div>
          )}

          {editError && (
            <div role="alert" className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-[#991B1B]">
              {editError}
            </div>
          )}

          {listLoading && guests.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#755C48] flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#C5A46D]" />
              <span>Loading guest invitations...</span>
            </div>
          ) : guests.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#755C48]">
              {searchInput.trim()
                ? `No guests matched "${searchInput.trim()}".`
                : 'No guest links generated yet. Add your first guest above!'}
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden lg:block mt-5 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#C5A46D]/35 text-[11px] uppercase tracking-wider text-[#755C48]">
                      <th className="py-3 pr-4 font-semibold">Guest Name</th>
                      <th className="py-3 px-4 font-semibold">Personalized Link</th>
                      <th className="py-3 px-4 font-semibold">Visits</th>
                      <th className="py-3 px-4 font-semibold">Last Visited</th>
                      <th className="py-3 px-4 font-semibold">Created</th>
                      <th className="py-3 pl-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C5A46D]/20 text-sm">
                    {guests.map((guest) => {
                      const inviteUrl = buildInviteUrl(guest.token);
                      const isEditing = editingId === guest.id;
                      const isConfirmDelete = confirmDeleteId === guest.id;

                      return (
                        <tr key={guest.id} className="hover:bg-[#F8F3E9]/60 transition-colors">
                          <td className="py-3.5 pr-4 font-medium text-[#711F2C]">
                            {isEditing ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={editingName}
                                  onChange={(e) => setEditingName(e.target.value)}
                                  maxLength={80}
                                  className="w-48 rounded-lg border border-[#C5A46D] bg-white px-2.5 py-1.5 text-sm text-[#55402E] focus:outline-none focus:border-[#711F2C]"
                                />
                                <button
                                  type="button"
                                  disabled={editBusy}
                                  onClick={() => saveEdit(guest.id)}
                                  aria-label="Save name"
                                  className="p-1.5 rounded-lg bg-[#711F2C] text-white hover:bg-[#53141E] cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={cancelEdit}
                                  aria-label="Cancel edit"
                                  className="p-1.5 rounded-lg border border-[#C5A46D]/60 text-[#755C48] hover:text-[#711F2C] cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <span>{guest.name}</span>
                            )}
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <code className="text-xs px-2.5 py-1 rounded-md bg-[#F8F3E9] border border-[#C5A46D]/35 text-[#55402E]">
                                /invite/{guest.token}
                              </code>
                              <a
                                href={inviteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open invite for ${guest.name}`}
                                className="text-[#9C5530] hover:text-[#711F2C]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                guest.visitCount > 0
                                  ? 'bg-[#1F7A4D]/10 text-[#1F7A4D]'
                                  : 'bg-[#755C48]/10 text-[#755C48]'
                              }`}
                            >
                              {guest.visitCount}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-xs text-[#755C48]">
                            {formatDateTime(guest.lastVisitedAt)}
                          </td>

                          <td className="py-3.5 px-4 text-xs text-[#755C48]">
                            {formatDateShort(guest.createdAt)}
                          </td>

                          <td className="py-3.5 pl-4">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => copyText(inviteUrl, `copy-${guest.id}`)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#C5A46D]/60 text-xs font-medium text-[#711F2C] hover:bg-[#711F2C]/5 cursor-pointer"
                              >
                                {copiedId === `copy-${guest.id}` ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#1F7A4D]" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>

                              <a
                                href={buildWhatsAppShareHref(guest.name, inviteUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1F7A4D] text-white text-xs font-medium hover:bg-[#175F3B]"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>

                              {!isEditing && (
                                <button
                                  type="button"
                                  onClick={() => startEdit(guest)}
                                  aria-label={`Edit ${guest.name}`}
                                  className="p-1.5 rounded-lg border border-[#C5A46D]/50 text-[#755C48] hover:text-[#711F2C] cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}

                              {isConfirmDelete ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={deleteBusyId === guest.id}
                                    onClick={() => handleDelete(guest.id)}
                                    className="px-2 py-1 rounded-lg bg-[#991B1B] text-white text-xs cursor-pointer"
                                  >
                                    {deleteBusyId === guest.id ? '...' : 'Confirm'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId('')}
                                    className="px-2 py-1 rounded-lg border border-[#C5A46D]/50 text-xs text-[#755C48] cursor-pointer"
                                  >
                                    No
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(guest.id)}
                                  aria-label={`Delete ${guest.name}`}
                                  className="p-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile / Tablet Cards */}
              <div className="lg:hidden mt-5 space-y-4">
                {guests.map((guest) => {
                  const inviteUrl = buildInviteUrl(guest.token);
                  const isEditing = editingId === guest.id;
                  const isConfirmDelete = confirmDeleteId === guest.id;

                  return (
                    <div
                      key={guest.id}
                      className="rounded-2xl border border-[#C5A46D]/45 bg-white p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        {isEditing ? (
                          <div className="flex-1 flex items-center gap-1.5">
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              maxLength={80}
                              className="flex-1 rounded-lg border border-[#C5A46D] px-3 py-1.5 text-sm text-[#55402E]"
                            />
                            <button
                              type="button"
                              disabled={editBusy}
                              onClick={() => saveEdit(guest.id)}
                              aria-label="Save name"
                              className="p-2 rounded-lg bg-[#711F2C] text-white cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={cancelEdit}
                              aria-label="Cancel edit"
                              className="p-2 rounded-lg border border-[#C5A46D]/60 text-[#755C48] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div>
                            <h3 className="font-serif text-lg font-semibold text-[#711F2C]">
                              {guest.name}
                            </h3>
                            <p className="text-xs text-[#755C48]">
                              Created {formatDateShort(guest.createdAt)} • Last visit: {formatDateTime(guest.lastVisitedAt)}
                            </p>
                          </div>
                        )}

                        <span
                          className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            guest.visitCount > 0
                              ? 'bg-[#1F7A4D]/10 text-[#1F7A4D]'
                              : 'bg-[#755C48]/10 text-[#755C48]'
                          }`}
                        >
                          {guest.visitCount} visits
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F8F3E9] border border-[#C5A46D]/30 px-3 py-2">
                        <code className="text-xs text-[#55402E] break-all">{inviteUrl}</code>
                        <a
                          href={inviteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open invite for ${guest.name}`}
                          className="text-[#711F2C] shrink-0"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyText(inviteUrl, `mob-copy-${guest.id}`)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#C5A46D]/60 text-xs font-medium text-[#711F2C] cursor-pointer"
                        >
                          {copiedId === `mob-copy-${guest.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1F7A4D]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>

                        <a
                          href={buildWhatsAppShareHref(guest.name, inviteUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1F7A4D] text-white text-xs font-medium"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>

                        {!isEditing && (
                          <button
                            type="button"
                            onClick={() => startEdit(guest)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#C5A46D]/50 text-xs text-[#755C48] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        )}

                        {isConfirmDelete ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={deleteBusyId === guest.id}
                              onClick={() => handleDelete(guest.id)}
                              className="px-3 py-1.5 rounded-full bg-[#991B1B] text-white text-xs cursor-pointer"
                            >
                              {deleteBusyId === guest.id ? 'Deleting...' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId('')}
                              className="px-3 py-1.5 rounded-full border border-[#C5A46D]/50 text-xs text-[#755C48] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(guest.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-red-200 text-xs text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
