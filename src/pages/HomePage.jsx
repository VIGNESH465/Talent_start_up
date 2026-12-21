import { Link } from 'react-router-dom';
import { Sparkles, Clapperboard, TrendingUp, MapPin, UserPlus, Clock, BadgeCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { PostCard } from '../components/PostCard';
import { Avatar } from '../components/Avatar';
import { formatDate } from '../lib/utils';

export function HomePage() {
  const { currentUser, users } = useAuth();
  const { posts, hirings, sendConnectionRequest, isConnected, hasPendingRequest } = useData();

  const suggestions = users.filter((u) => u.id !== currentUser?.id).slice(0, 4);
  const recentHirings = hirings.slice(0, 2);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        <div className="card overflow-hidden">
          <div className="relative p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(226,180,90,0.18),_transparent_55%)]" />
            <div className="relative">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                <Sparkles className="h-3.5 w-3.5" /> The short-film talent network
              </div>
              <h1 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                Welcome, {currentUser?.name?.split(' ')[0] || 'Creator'} 👋
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-gray-400">
                Discover filmmakers, showcase your work, and find your next short-film collaboration across Tamil Nadu.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/create" className="btn-primary">Create a Post</Link>
                <Link to="/explore" className="btn-secondary">Explore Talent</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-white">Your feed</h2>
          <span className="text-xs text-gray-500">Showcases & verified hiring posts</span>
        </div>

        <div className="space-y-5">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          {posts.length === 0 && (
            <div className="card p-10 text-center text-gray-400">No posts yet. Be the first to share your work!</div>
          )}
        </div>
      </div>

      <aside className="space-y-6 lg:col-span-4">
        <div className="card p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-brand" />
            <h3 className="font-heading text-sm font-bold text-white">People to connect with</h3>
          </div>
          <div className="space-y-4">
            {suggestions.map((person) => {
              const connected = isConnected(currentUser?.id, person.id);
              const pending = hasPendingRequest(currentUser?.id, person.id);
              return (
                <div key={person.id} className="flex items-center gap-3">
                  <Link to={`/profile/${person.id}`}>
                    <Avatar src={person.avatar} name={person.name} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <Link to={`/profile/${person.id}`} className="truncate text-sm font-medium text-gray-200 hover:text-brand">{person.name}</Link>
                      {person.verified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-brand" />}
                    </div>
                    <p className="truncate text-xs text-gray-500">{person.profession}</p>
                    {person.location && <p className="flex items-center gap-1 truncate text-[11px] text-gray-600"><MapPin className="h-3 w-3" />{person.location}</p>}
                  </div>
                  {connected ? (
                    <span className="shrink-0 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300">Connected</span>
                  ) : pending ? (
                    <span className="shrink-0 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-medium text-amber-300">Pending</span>
                  ) : (
                    <button onClick={() => sendConnectionRequest(person.id)} className="btn-primary !px-2.5 !py-1.5 !text-[11px] shrink-0">
                      <UserPlus className="h-3.5 w-3.5" /> Connect
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <Link to="/explore" className="mt-4 block text-xs font-medium text-brand hover:underline">See all talent →</Link>
        </div>

        <div className="card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Clapperboard className="h-4 w-4 text-brand" />
            <h3 className="font-heading text-sm font-bold text-white">Hiring now</h3>
            <span className="ml-auto rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-medium text-brand">Verified</span>
          </div>
          <div className="space-y-4">
            {recentHirings.map((h) => {
              const poster = users.find((u) => u.id === h.postedBy);
              return (
                <div key={h.id} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-white">{h.hiringRole}</p>
                      <p className="text-xs text-gray-400">{h.projectName}</p>
                    </div>
                    {poster?.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />}
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{h.location}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-amber-300">
                    <Clock className="h-3.5 w-3.5" /> Apply by {formatDate(h.deadline)}
                  </p>
                </div>
              );
            })}
          </div>
          <Link to="/hiring" className="mt-4 block text-xs font-medium text-brand hover:underline">View all opportunities →</Link>
        </div>

        <div className="card p-5">
          <p className="text-xs leading-relaxed text-gray-500">
            <span className="font-semibold text-gray-300">TalentUp</span> is a space for short-film directors, actors, editors, assistant directors, and cinematographers across Tamil Nadu to showcase work and build real connections.
          </p>
        </div>
      </aside>
    </div>
  );
}
