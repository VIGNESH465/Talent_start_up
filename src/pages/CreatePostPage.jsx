import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, Video, Send, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Avatar } from '../components/Avatar';
import { fileToDataUrl } from '../lib/utils';

export function CreatePostPage() {
  const { currentUser } = useAuth();
  const { createPost } = useData();
  const navigate = useNavigate();
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState(null); // { url, type, name, dataUrl }
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFile = async (e, kind) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');
    if (kind === 'image' && !isImage) return setError('Please select an image file.');
    if (kind === 'video' && !isVideo) return setError('Please select a video file.');

    const url = URL.createObjectURL(file);
    let dataUrl = null;
    // Persist images to localStorage for demo; videos use session object URL (too large for localStorage).
    if (isImage && file.size <= 1.5 * 1024 * 1024) {
      dataUrl = await fileToDataUrl(file);
    } else if (isImage) {
      setError('Image is large (over 1.5MB) — it will preview now but may not persist after refresh.');
    }
    if (isVideo) {
      setError('Video preview works for this session. (Large videos are not saved to localStorage in this frontend-only demo.)');
    }
    setMedia({ url, type: isVideo ? 'video' : 'image', name: file.name, dataUrl });
  };

  const publish = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!caption.trim() && !media) {
      setError('Add a caption or upload an image/video to publish.');
      setLoading(false);
      return;
    }
    const mediaValue = media ? (media.dataUrl || media.url) : '';
    createPost({ type: media?.type || 'image', media: mediaValue, caption });
    setLoading(false);
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl">Create post</h1>
        <p className="mt-1 text-sm text-gray-400">Share your work, behind-the-scenes, or a casting update with the community.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={publish} className="card space-y-4 p-5">
          <div className="flex items-center gap-3">
            <Avatar src={currentUser?.avatar} name={currentUser?.name} />
            <div>
              <p className="text-sm font-semibold text-white">{currentUser?.name}</p>
              <p className="text-xs text-gray-500">{currentUser?.profession}</p>
            </div>
          </div>

          <div>
            <label className="label" htmlFor="caption">Caption</label>
            <textarea
              id="caption"
              rows={5}
              className="input-field resize-none"
              placeholder="Write something about your work... (e.g. role, project, what you're looking for)"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          <div>
            <p className="label">Upload media</p>
            <div className="flex flex-wrap gap-3">
              <label className="btn-secondary cursor-pointer !py-2">
                <ImagePlus className="h-4 w-4" /> Upload image
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, 'image')} />
              </label>
              <label className="btn-secondary cursor-pointer !py-2">
                <Video className="h-4 w-4" /> Upload video
                <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFile(e, 'video')} />
              </label>
              {media && (
                <button type="button" onClick={() => setMedia(null)} className="btn-ghost text-red-300 hover:text-red-200">
                  <X className="h-4 w-4" /> Remove
                </button>
              )}
            </div>
            {media && <p className="mt-2 text-xs text-gray-500">Selected: {media.name}</p>}
          </div>

          {error && <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-200">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary" disabled={loading}>
              <Send className="h-4 w-4" /> {loading ? 'Publishing...' : 'Publish post'}
            </button>
            <button type="button" onClick={() => navigate('/')} className="btn-secondary">Cancel</button>
          </div>
        </form>

        <div className="card overflow-hidden">
          <div className="border-b border-white/10 px-4 py-3">
            <p className="text-sm font-semibold text-white">Preview</p>
            <p className="text-xs text-gray-500">How your post will look</p>
          </div>
          <div className="flex items-center gap-3 p-4">
            <Avatar src={currentUser?.avatar} name={currentUser?.name} />
            <div>
              <p className="text-sm font-semibold text-white">{currentUser?.name}</p>
              <p className="text-xs text-gray-500">{currentUser?.profession}</p>
            </div>
          </div>
          <div className="flex min-h-[220px] items-center justify-center border-y border-white/10 bg-black/40">
            {media ? (
              media.type === 'video' ? (
                <video src={media.url} controls className="max-h-[320px] w-full object-contain" />
              ) : (
                <img src={media.url} alt="Preview" className="max-h-[320px] w-full object-cover" />
              )
            ) : (
              <div className="p-8 text-center text-sm text-gray-500">
                <ImagePlus className="mx-auto mb-2 h-8 w-8 text-gray-600" />
                Your image or video preview will appear here.
              </div>
            )}
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-300 whitespace-pre-line">
              {caption || <span className="text-gray-500">Your caption will appear here...</span>}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
