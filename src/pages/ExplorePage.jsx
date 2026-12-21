import { useMemo, useState } from 'react';
import { Search, MapPin, BadgeCheck, UserPlus, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Avatar } from '../components/Avatar';

const ROLES = ['All', 'Short-Film Director', 'Film Editor', 'Cinematographer', 'Actor', 'Assistant Director', 'Production Team'];

export function ExplorePage() {
  const { currentUser, users } = useAuth();
  const { sendConnectionRequest, isConnected, hasPendingRequest } = useData();
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All');

  const people = useMemo(() => {
    return users.filter((u) => {
      if (u.id === currentUser?.id) return false;
      const matchesRole = role === 'All' || u.profession === role || (role === 'Production Team' && u.accountType === 'Production Team');
      const q = query.trim().toLowerCase();
      const hay = `${u.name} ${u.profession} ${u.location} ${(u.skills || []).join(' ')}`.toLowerCase();
      const matchesQuery = !q || hay.includes(q);
      return matchesRole && matchesQuery;
    });
  }, [users, currentUser, query, role]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl">Explore talent</h1>
        <p className="mt-1 text-sm text-gray-400">Discover actors, editors, directors, cinematographers, and film crews.</p>
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <input
              className="input-field pl-10"
              placeholder="Search by name or profession..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="text-xs text-gray-500">{people.length} result{people.length !== 1 ? 's' : ''}</div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${role === r ? 'bg-brand text-black' : 'border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {people.map((person) => {
          const connected = isConnected(currentUser?.id, person.id);
          const pending = hasPendingRequest(currentUser?.id, person.id);
          return (
            <div key={person.id} className="card p-5">
              <div className="flex items-start gap-4">
                <Link to={`/profile/${person.id}`}>
                  <Avatar src={person.avatar} name={person.name} size="lg" />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Link to={`/profile/${person.id}`} className="truncate font-semibold text-white hover:text-brand">
                      {person.name}
                    </Link>
                    {person.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />}
                  </div>
                  <p className="text-sm text-brand/90">{person.profession}</p>
                  {person.location && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="h-3.5 w-3.5" /> {person.location}
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-3 line-clamp-2 text-sm text-gray-400">{person.bio || 'No bio added yet.'}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(person.skills || []).slice(0, 3).map((skill) => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                {connected ? (
                  <span className="btn-secondary !py-2 text-xs !text-emerald-300 !border-emerald-500/30">Connected</span>
                ) : pending ? (
                  <span className="btn-secondary !py-2 text-xs !text-amber-300 !border-amber-500/30">Request sent</span>
                ) : (
                  <button onClick={() => sendConnectionRequest(person.id)} className="btn-primary !py-2 text-xs">
                    <UserPlus className="h-3.5 w-3.5" /> Connect
                  </button>
                )}
                <Link to={`/profile/${person.id}`} className="btn-secondary !py-2 text-xs">
                  View profile
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {people.length === 0 && (
        <div className="card p-10 text-center">
          <MessageCircle className="mx-auto mb-3 h-8 w-8 text-gray-600" />
          <p className="text-gray-400">No talent found. Try a different search or role filter.</p>
        </div>
      )}
    </div>
  );
}
