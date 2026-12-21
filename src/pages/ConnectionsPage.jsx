import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Check, X, Users, Clock, BadgeCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Avatar } from '../components/Avatar';

export function ConnectionsPage() {
  const { currentUser, users, getUserById } = useAuth();
  const { connections, requests, sendConnectionRequest, acceptRequest, rejectRequest, isConnected, hasPendingRequest } = useData();
  const [tab, setTab] = useState('connections');

  const myConnections = useMemo(() => {
    const ids = connections.filter((c) => c.userId === currentUser?.id).map((c) => c.connectedTo);
    return users.filter((u) => ids.includes(u.id));
  }, [connections, users, currentUser]);

  const incoming = useMemo(
    () => requests.filter((r) => r.toId === currentUser?.id && r.status === 'pending'),
    [requests, currentUser]
  );
  const outgoing = useMemo(
    () => requests.filter((r) => r.fromId === currentUser?.id && r.status === 'pending'),
    [requests, currentUser]
  );

  const suggestions = useMemo(() => {
    return users.filter((u) => {
      if (u.id === currentUser?.id) return false;
      if (isConnected(currentUser?.id, u.id)) return false;
      if (hasPendingRequest(currentUser?.id, u.id)) return false;
      if (hasPendingRequest(u.id, currentUser?.id)) return false;
      return true;
    });
  }, [users, currentUser, connections, requests]);

  const tabs = [
    { key: 'connections', label: `My Connections (${myConnections.length})` },
    { key: 'pending', label: `Pending (${incoming.length})` },
    { key: 'discover', label: 'Find People' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl">Connections</h1>
        <p className="mt-1 text-sm text-gray-400">Build your filmmaking network and collaborate on the next short film.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t.key ? 'bg-brand text-black' : 'border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'connections' && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {myConnections.map((person) => (
            <div key={person.id} className="card flex items-center gap-4 p-4">
              <Link to={`/profile/${person.id}`}><Avatar src={person.avatar} name={person.name} size="lg" /></Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <Link to={`/profile/${person.id}`} className="truncate font-semibold text-white hover:text-brand">{person.name}</Link>
                  {person.verified && <BadgeCheck className="h-4 w-4 text-brand" />}
                </div>
                <p className="truncate text-sm text-gray-400">{person.profession}</p>
                <p className="text-xs text-gray-500">{person.location}</p>
              </div>
            </div>
          ))}
          {myConnections.length === 0 && (
            <div className="card col-span-full p-10 text-center text-gray-400">
              <Users className="mx-auto mb-3 h-8 w-8 text-gray-600" />
              No connections yet. Discover filmmakers and send a request.
            </div>
          )}
        </div>
      )}

      {tab === 'pending' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-base font-semibold text-white">Incoming requests</h2>
            {incoming.map((req) => {
              const person = getUserById(req.fromId);
              if (!person) return null;
              return (
                <div key={req.id} className="card flex items-center gap-4 p-4">
                  <Link to={`/profile/${person.id}`}><Avatar src={person.avatar} name={person.name} /></Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/profile/${person.id}`} className="block truncate font-semibold text-white hover:text-brand">{person.name}</Link>
                    <p className="truncate text-xs text-gray-400">{person.profession}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => acceptRequest(req.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25" aria-label="Accept">
                      <Check className="h-4 w-4" />
                    </button>
                    <button onClick={() => rejectRequest(req.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-300 hover:bg-red-500/20" aria-label="Reject">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
            {incoming.length === 0 && <div className="card p-6 text-sm text-gray-500">No incoming requests.</div>}
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-base font-semibold text-white">Sent requests</h2>
            {outgoing.map((req) => {
              const person = getUserById(req.toId);
              if (!person) return null;
              return (
                <div key={req.id} className="card flex items-center gap-4 p-4">
                  <Link to={`/profile/${person.id}`}><Avatar src={person.avatar} name={person.name} /></Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/profile/${person.id}`} className="block truncate font-semibold text-white hover:text-brand">{person.name}</Link>
                    <p className="truncate text-xs text-gray-400">{person.profession}</p>
                  </div>
                  <span className="chip text-amber-300 border-amber-500/30"><Clock className="mr-1 h-3 w-3" /> Pending</span>
                </div>
              );
            })}
            {outgoing.length === 0 && <div className="card p-6 text-sm text-gray-500">No sent requests.</div>}
          </div>
        </div>
      )}

      {tab === 'discover' && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {suggestions.map((person) => (
            <div key={person.id} className="card flex items-center gap-4 p-4">
              <Link to={`/profile/${person.id}`}><Avatar src={person.avatar} name={person.name} size="lg" /></Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <Link to={`/profile/${person.id}`} className="truncate font-semibold text-white hover:text-brand">{person.name}</Link>
                  {person.verified && <BadgeCheck className="h-4 w-4 text-brand" />}
                </div>
                <p className="truncate text-sm text-gray-400">{person.profession}</p>
              </div>
              <button onClick={() => sendConnectionRequest(person.id)} className="btn-primary !px-3 !py-2 text-xs">
                <UserPlus className="h-3.5 w-3.5" /> Connect
              </button>
            </div>
          ))}
          {suggestions.length === 0 && <div className="card col-span-full p-10 text-center text-gray-400">You're already connected with everyone here.</div>}
        </div>
      )}
    </div>
  );
}
