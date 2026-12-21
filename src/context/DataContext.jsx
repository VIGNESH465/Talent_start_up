import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, seedPosts, seedConnections, seedRequests, seedHirings, seedApplications } from '../data/mockData';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function DataProvider({ children }) {
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState(() => load(STORAGE_KEYS.POSTS, seedPosts));
  const [connections, setConnections] = useState(() => load(STORAGE_KEYS.CONNECTIONS, seedConnections));
  const [requests, setRequests] = useState(() => load(STORAGE_KEYS.REQUESTS, seedRequests));
  const [hirings, setHirings] = useState(() => load(STORAGE_KEYS.HIRINGS, seedHirings));
  const [applications, setApplications] = useState(() => load(STORAGE_KEYS.APPLICATIONS, seedApplications));

  useEffect(() => { localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.CONNECTIONS, JSON.stringify(connections)); }, [connections]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests)); }, [requests]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.HIRINGS, JSON.stringify(hirings)); }, [hirings]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications)); }, [applications]);

  const createPost = ({ type, media, caption }) => {
    if (!currentUser) return;
    const post = {
      id: 'p' + Date.now(),
      authorId: currentUser.id,
      kind: currentUser.accountType === 'Production Team' ? 'hiring' : 'showcase',
      type,
      media,
      caption: caption.trim(),
      createdAt: new Date().toISOString(),
      likes: [],
      shares: 0,
      comments: [],
    };
    setPosts((prev) => [post, ...prev]);
  };

  const toggleLike = (postId) => {
    if (!currentUser) return;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const liked = p.likes.includes(currentUser.id);
        return { ...p, likes: liked ? p.likes.filter((id) => id !== currentUser.id) : [...p.likes, currentUser.id] };
      })
    );
  };

  const sharePost = (postId) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, shares: (p.shares || 0) + 1 } : p)));
  };

  const addComment = (postId, text) => {
    if (!currentUser || !text.trim()) return;
    const comment = { id: 'c' + Date.now(), authorId: currentUser.id, text: text.trim(), createdAt: new Date().toISOString() };
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)));
  };

  const isConnected = (a, b) => connections.some((c) => c.userId === a && c.connectedTo === b);
  const hasPendingRequest = (from, to) => requests.some((r) => r.fromId === from && r.toId === to && r.status === 'pending');

  const sendConnectionRequest = (toId) => {
    if (!currentUser || currentUser.id === toId) return;
    if (isConnected(currentUser.id, toId) || hasPendingRequest(currentUser.id, toId)) return;
    setRequests((prev) => [
      ...prev.filter((r) => !(r.fromId === toId && r.toId === currentUser.id && r.status === 'pending')),
      { id: 'r' + Date.now(), fromId: currentUser.id, toId, status: 'pending', createdAt: new Date().toISOString() },
    ]);
  };

  const acceptRequest = (requestId) => {
    const req = requests.find((r) => r.id === requestId);
    if (!req) return;
    setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: 'accepted' } : r)));
    setConnections((prev) => {
      const exists = prev.some((c) => c.userId === req.fromId && c.connectedTo === req.toId);
      if (exists) return prev;
      return [...prev, { userId: req.fromId, connectedTo: req.toId }, { userId: req.toId, connectedTo: req.fromId }];
    });
  };

  const rejectRequest = (requestId) => {
    setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: 'rejected' } : r)));
  };

  const createHiring = (payload) => {
    if (!currentUser) return;
    const hiring = { id: 'h' + Date.now(), postedBy: currentUser.id, createdAt: new Date().toISOString(), ...payload };
    setHirings((prev) => [hiring, ...prev]);
  };

  const applyToHiring = (hiringId, message) => {
    if (!currentUser) return { ok: false, error: 'Login required.' };
    if (applications.some((a) => a.hiringId === hiringId && a.applicantId === currentUser.id)) {
      return { ok: false, error: 'You already applied to this role.' };
    }
    setApplications((prev) => [...prev, { id: 'a' + Date.now(), hiringId, applicantId: currentUser.id, message: message || '', createdAt: new Date().toISOString() }]);
    return { ok: true };
  };

  const value = useMemo(
    () => ({
      posts, connections, requests, hirings, applications,
      createPost, toggleLike, addComment, sharePost,
      isConnected, hasPendingRequest, sendConnectionRequest, acceptRequest, rejectRequest,
      createHiring, applyToHiring,
    }),
    [posts, connections, requests, hirings, applications, currentUser]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
