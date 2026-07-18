export type AccountRole = 'user' | 'staff' | 'partner' | 'organization' | null;

export const AUTH_SESSION_KEY = 'bookio-auth-session';

export interface AuthSession {
  isAuthenticated: boolean;
  role: AccountRole;
}

export function getDashboardPath(role: AccountRole) {
  if (role === 'partner' || role === 'organization') {
    return '/bussiness/dashboard';
  }

  if (role === 'staff') {
    return '/bussiness/staffmanagement';
  }

  return '/dashboard';
}

export function getAccountButtonLabel(role: AccountRole) {
  return role === 'partner' || role === 'organization' || role === 'staff'
    ? 'Dashboard'
    : 'Profile';
}

export function getStoredAuthSession(): AuthSession {
  if (typeof window === 'undefined') {
    return { isAuthenticated: false, role: null };
  }

  try {
    const raw = window.localStorage.getItem(AUTH_SESSION_KEY);

    if (!raw) {
      return { isAuthenticated: false, role: null };
    }

    const parsed = JSON.parse(raw) as Partial<AuthSession>;

    if (
      parsed.role === 'user' ||
      parsed.role === 'staff' ||
      parsed.role === 'partner' ||
      parsed.role === 'organization'
    ) {
      return { isAuthenticated: true, role: parsed.role };
    }
  } catch {
    // Ignore malformed storage values and fall back to a logged-out state.
  }

  return { isAuthenticated: false, role: null };
}

export function saveAuthSession(role: AccountRole) {
  if (typeof window === 'undefined') {
    return;
  }

  const session = {
    isAuthenticated: role !== null,
    role,
  };

  window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

export function clearAuthSession() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(AUTH_SESSION_KEY);
}
