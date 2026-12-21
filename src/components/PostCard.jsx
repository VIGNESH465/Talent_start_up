import { useState } from 'react';
import { Heart, MessageCircle, Send, BadgeCheck, Share2, Clapperboard, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { timeAgo } from '../lib/utils';
import { Avatar } from './Avatar';

export function PostCard({ post }) {
  const { currentUser, getUserById } = useAuth();
  const { toggleLike, addComment, sharePost } = useData();
  const [showComments, setShowComments] = useState(false);
  const [text, setText] = useState('');
  const [shareNote, setShareNote] = useState('');
  const author = getUserById(post.authorId);
  if (!author) return null;
  const liked = post.likes.includes(currentUser?.id);
  const canComment = text.trim().length > 0;
  const isHiring = post.kind === 'hiring';

  const submitComment = (e) => {
    e.preventDefault();
    if (!canComment) return;
    addComment(post.id, text);
    setText('');
    setShowComments(true);
  };

  const handleShare = async () => {
    sharePost(post.id);
    const url = window.location.origin + `/profile/${author.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${author.name} on TalentUp`, text: post.caption?.slice(0, 100) || 'Check this out on TalentUp', url });
        setShareNote('Shared');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setShareNote('Link copied');
      } else {
        setShareNote('Shared');
      }
    } catch {
      setShareNote('Share count updated');
    }
    setTimeout(() => setShareNote(''), 1800);
  };

  return (
    <article className="card overflow-hidden">
      <div className="flex items-center gap-3 p-4">
        <Link to={`/profile/${author.id}`}>
          <Avatar src={author.avatar} name={author.name} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Link to={`/profile/${author.id}`} className="truncate text-sm font-semibold text-white hover:text-brand">
              {author.name}
            </Link>
            {author.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />}
            <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${isHiring ? 'border-brand/40 bg-brand/10 text-brand' : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'}`}>
              {isHiring ? <Briefcase className="h-3 w-3" /> : <Clapperboard className="h-3 w-3" />}
              {isHiring ? 'Hiring Announcement' : 'Talent Showcase'}
            </span>
          </div>
          <p className="truncate text-xs text-gray-400">
            {author.profession}{author.location ? ` · ${author.location}` : ''}
          </p>
          {author.experience && <p className="truncate text-[11px] text-gray-500">{author.experience}</p>}
        </div>
        <span className="shrink-0 text-xs text-gray-500">{timeAgo(post.createdAt)}</span>
      </div>

      {post.media && (
        <div className="relative border-y border-white/10 bg-black">
          {post.type === 'video' ? (
            <video src={post.media} controls className="max-h-[520px] w-full object-contain" />
          ) : (
            <img src={post.media} alt={post.caption || 'Post'} className="max-h-[520px] w-full object-cover" />
          )}
          <div className="absolute bottom-3 left-3">
            <span className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium text-gray-200 backdrop-blur">
              {isHiring ? 'Project hiring post' : 'Portfolio preview'}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-3 p-4">
        <div className="flex items-center gap-5">
          <button
            onClick={() => toggleLike(post.id)}
            className={`flex items-center gap-1.5 text-sm transition ${liked ? 'text-rose-400' : 'text-gray-300 hover:text-rose-400'}`}
          >
            <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
            <span>{post.likes.length}</span>
          </button>
          <button
            onClick={() => setShowComments((v) => !v)}
            className="flex items-center gap-1.5 text-sm text-gray-300 transition hover:text-brand"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{post.comments.length}</span>
          </button>
          <button onClick={handleShare} className="flex items-center gap-1.5 text-sm text-gray-300 transition hover:text-brand">
            <Share2 className="h-5 w-5" />
            <span>{post.shares || 0}</span>
          </button>
          {shareNote && <span className="text-xs text-emerald-300">{shareNote}</span>}
        </div>

        {post.caption && (
          <p className="text-sm leading-relaxed text-gray-200">
            <Link to={`/profile/${author.id}`} className="mr-2 font-semibold text-white hover:text-brand">
              {author.name}
            </Link>
            <span className="whitespace-pre-line text-gray-300">{post.caption}</span>
          </p>
        )}

        {post.comments.length > 0 && !showComments && (
          <button onClick={() => setShowComments(true)} className="text-xs text-gray-500 hover:text-gray-300">
            View all {post.comments.length} comment{post.comments.length > 1 ? 's' : ''}
          </button>
        )}

        {showComments && post.comments.length > 0 && (
          <div className="space-y-2 rounded-lg bg-white/[0.03] p-3">
            {post.comments.map((c) => {
              const ca = getUserById(c.authorId);
              return (
                <div key={c.id} className="text-sm">
                  <span className="mr-2 font-semibold text-gray-200">{ca?.name || 'User'}</span>
                  <span className="text-gray-400">{c.text}</span>
                </div>
              );
            })}
          </div>
        )}

        <form onSubmit={submitComment} className="flex items-center gap-2 border-t border-white/10 pt-3">
          <Avatar src={currentUser?.avatar} name={currentUser?.name} size="sm" />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-200 placeholder:text-gray-500 outline-none"
          />
          <button type="submit" disabled={!canComment} className="text-brand disabled:opacity-40" aria-label="Send comment">
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </article>
  );
}
