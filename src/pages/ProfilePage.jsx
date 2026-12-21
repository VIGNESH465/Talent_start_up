import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, BadgeCheck, Pencil, UserPlus, Briefcase, Clapperboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Avatar } from '../components/Avatar';
import { PostCard } from '../components/PostCard';

export function ProfilePage() {
  const { id } = useParams();
  const { currentUser, getUserById, updateProfile } = useAuth();
  const { posts, sendConnectionRequest, isConnected, hasPendingRequest } = useData();
  const profileUser = id ? getUserById(id) : currentUser;
  const isOwn = !id || id === currentUser?.id;

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);

  const userPosts = useMemo(() => posts.filter((p) => p.authorId === profileUser?.id), [posts, profileUser]);

  if (!profileUser) {
    return (
      <div className="card p-10 text-center">
        <p className="text-gray-400">Profile not found.</p>
        <Link to="/explore" className="mt-4 inline-block text-brand hover:underline">Back to Explore</Link>
      </div>
    );
  }

  const startEdit = () => {
    setForm({
      name: profileUser.name || '',
      profession: profileUser.profession || '',
      location: profileUser.location || '',
      bio: profileUser.bio || '',
      skills: (profileUser.skills || []).join(', '),
      experience: profileUser.experience || '',
      avatar: profileUser.avatar || '',
    });
    setEditing(true);
  };

  const save = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim(),
      profession: form.profession.trim(),
      location: form.location.trim(),
      bio: form.bio.trim(),
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      experience: form.experience.trim(),
      avatar: form.avatar.trim(),
    });
    setEditing(false);
  };

  const connected = isConnected(currentUser?.id, profileUser.id);
  const pending = hasPendingRequest(currentUser?.id, profileUser.id);

  return (
    <div className="space-y-6">
      <div className="card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-[#3a2a10] via-[#6b4a1a] to-[#1f1a14] sm:h-36" />
        <div className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="-mt-16 sm:-mt-20">
                <Avatar src={profileUser.avatar} name={profileUser.name} size="xl" className="ring-4 ring-[#141414]" />
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-heading text-2xl font-bold text-white">{profileUser.name}</h1>
                  {profileUser.verified && <BadgeCheck className="h-5 w-5 text-brand" />}
                </div>
                <p className="text-sm font-medium text-brand">{profileUser.profession}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
                  {profileUser.location && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{profileUser.location}</span>}
                  <span className="flex items-center gap-1"><Clapperboard className="h-3.5 w-3.5" />{profileUser.accountType}</span>
                  {profileUser.experience && <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{profileUser.experience}</span>}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              {isOwn ? (
                <button onClick={startEdit} className="btn-secondary"><Pencil className="h-4 w-4" /> Edit profile</button>
              ) : connected ? (
                <span className="btn-secondary !text-emerald-300 !border-emerald-500/30">Connected</span>
              ) : pending ? (
                <span className="btn-secondary !text-amber-300 !border-amber-500/30">Request sent</span>
              ) : (
                <button onClick={() => sendConnectionRequest(profileUser.id)} className="btn-primary"><UserPlus className="h-4 w-4" /> Connect</button>
              )}
            </div>
          </div>

          {profileUser.bio && <p className="mt-5 max-w-3xl text-sm leading-relaxed text-gray-300">{profileUser.bio}</p>}

          {profileUser.skills?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {profileUser.skills.map((skill) => <span key={skill} className="chip">{skill}</span>)}
            </div>
          )}
        </div>
      </div>

      {editing && (
        <form onSubmit={save} className="card space-y-4 p-5 sm:p-6">
          <h2 className="font-heading text-lg font-bold text-white">Edit profile</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Full name</label>
              <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Profession</label>
              <input className="input-field" value={form.profession} onChange={(e) => setForm({ ...form, profession: e.target.value })} placeholder="e.g. Film Editor" />
            </div>
            <div>
              <label className="label">Location</label>
              <input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City, Country" />
            </div>
            <div>
              <label className="label">Experience</label>
              <input className="input-field" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 3+ years · 10 short films" />
            </div>
          </div>
          <div>
            <label className="label">Profile picture URL</label>
            <input className="input-field" value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} placeholder="https://..." />
          </div>
          <div>
            <label className="label">Skills (comma separated)</label>
            <input className="input-field" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Direction, Editing, Color Grading" />
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea rows={4} className="input-field resize-none" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Tell the community about yourself..." />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary">Save changes</button>
            <button type="button" onClick={() => setEditing(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-white">{isOwn ? 'Your portfolio posts' : 'Portfolio posts'}</h2>
          <span className="text-xs text-gray-500">{userPosts.length} post{userPosts.length !== 1 ? 's' : ''}</span>
        </div>
        {userPosts.length > 0 ? (
          <div className="space-y-5">
            {userPosts.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        ) : (
          <div className="card p-10 text-center text-gray-400">
            {isOwn ? (
              <>No posts yet. <Link to="/create" className="text-brand hover:underline">Create your first post</Link>.</>
            ) : (
              'No portfolio posts yet.'
            )}
          </div>
        )}
      </div>
    </div>
  );
}
