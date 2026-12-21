import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  STORAGE_KEYS,
  SEED_VERSION,
  seedUsers,
  seedPosts,
  seedConnections,
  seedRequests,
  seedHirings,
  seedApplications,
} from '../data/mockData';

const AuthContext = createContext(null);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function ensureSeeded() {
  const storedVersion = localStorage.getItem(STORAGE_KEYS.SEED_VERSION);
  if (storedVersion === SEED_VERSION) {
    return load(STORAGE_KEYS.USERS, seedUsers);
  }

  // Reseed demo data. Keep any custom-registered users (non-seed ids).
  const storedUsers = load(STORAGE_KEYS.USERS, null);
  const customUsers = Array.isArray(storedUsers) ? storedUsers.filter((u) => !seedUsers.some((s) => s.id === u.id)) : [];
  const mergedUsers = [...seedUsers, ...customUsers];

  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mergedUsers));
  localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(seedPosts));
  localStorage.setItem(STORAGE_KEYS.CONNECTIONS, JSON.stringify(seedConnections));
  localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(seedRequests));
  localStorage.setItem(STORAGE_KEYS.HIRINGS, JSON.stringify(seedHirings));
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(seedApplications));
  localStorage.setItem(STORAGE_KEYS.SEED_VERSION, SEED_VERSION);

  // If the logged-in session points to a removed user, clear it.
  const session = load(STORAGE_KEYS.SESSION, null);
  if (session && !mergedUsers.some((u) => u.id === session.userId)) {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }

  return mergedUsers;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => ensureSeeded());
  const [currentUser, setCurrentUser] = useState(() => {
    const session = load(STORAGE_KEYS.SESSION, null);
    if (!session) return null;
    const all = load(STORAGE_KEYS.USERS, seedUsers);
    return all.find((u) => u.id === session.userId) || null;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify({ userId: currentUser.id }));
    else localStorage.removeItem(STORAGE_KEYS.SESSION);
  }, [currentUser]);

  const register = ({ name, email, password, accountType }) => {
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: 'u' + Date.now(),
      name: name.trim(),
      email: normalized,
      password,
      accountType,
      profession: accountType === 'Production Team' ? 'Production Team' : 'Aspiring Filmmaker',
      location: '',
      bio: '',
      skills: [],
      experience: '',
      avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name.trim())}&backgroundColor=b45309&fontFamily=Arial&fontWeight=700`,
      verified: false,
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const normalized = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === normalized && u.password === password);
    if (!user) return { ok: false, error: 'Invalid email or password.' };
    setCurrentUser(user);
    return { ok: true };
  };

  const logout = () => setCurrentUser(null);

  const updateProfile = (updates) => {
    if (!currentUser) return;
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)));
    setCurrentUser((prev) => ({ ...prev, ...updates }));
  };

  const getUserById = (id) => users.find((u) => u.id === id) || null;

  const value = useMemo(
    () => ({ users, currentUser, register, login, logout, updateProfile, getUserById }),
    [users, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
