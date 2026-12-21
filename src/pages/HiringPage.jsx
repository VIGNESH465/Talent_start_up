import { useMemo, useState } from 'react';
import { Briefcase, MapPin, Calendar, Clock, BadgeCheck, PlusCircle, Users, Send, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Avatar } from '../components/Avatar';
import { formatDate } from '../lib/utils';

const emptyForm = {
  projectName: '',
  hiringRole: '',
  description: '',
  location: '',
  startDate: '',
  endDate: '',
  deadline: '',
};

export function HiringPage() {
  const { currentUser, getUserById } = useAuth();
  const { hirings, applications, createHiring, applyToHiring } = useData();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [applyOpen, setApplyOpen] = useState(null); // hiringId
  const [applyMsg, setApplyMsg] = useState('');
  const [expandedApps, setExpandedApps] = useState({});

  const isProduction = currentUser?.accountType === 'Production Team';
  const canPost = isProduction && currentUser?.verified;

  const myApplications = useMemo(
    () => new Set(applications.filter((a) => a.applicantId === currentUser?.id).map((a) => a.hiringId)),
    [applications, currentUser]
  );

  const onCreate = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!canPost) return setError('Only verified production teams can post hiring announcements.');
    for (const [k, v] of Object.entries(form)) {
      if (!String(v).trim()) return setError('Please fill in all fields.');
    }
    if (form.endDate < form.startDate) return setError('Project end date must be after start date.');
    if (form.deadline > form.startDate) return setError('Application deadline should be on or before the project start date.');
    createHiring({ ...form });
    setForm(emptyForm);
    setShowForm(false);
    setNotice('Hiring announcement posted.');
  };

  const onApply = (hiringId) => {
    const res = applyToHiring(hiringId, applyMsg);
    if (!res.ok) setError(res.error);
    else {
      setNotice('Application submitted successfully.');
      setApplyOpen(null);
      setApplyMsg('');
      setError('');
    }
  };

  const appsFor = (hiringId) => applications.filter((a) => a.hiringId === hiringId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl">Hiring opportunities</h1>
          <p className="mt-1 text-sm text-gray-400">Short-film projects looking for talent. Apply or post a role.</p>
        </div>
        {isProduction && (
          <button onClick={() => { setShowForm((v) => !v); setError(''); setNotice(''); }} className="btn-primary self-start">
            <PlusCircle className="h-4 w-4" /> {showForm ? 'Close form' : 'Post hiring announcement'}
          </button>
        )}
      </div>

      {notice && <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{notice}</p>}
      {error && <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      {isProduction && !currentUser?.verified && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <span className="font-semibold">Verification required:</span> Only verified production teams can create hiring announcements. (Demo: sign in as <span className="font-medium">studio@talentup.demo</span> / password123.)
        </div>
      )}

      {showForm && canPost && (
        <form onSubmit={onCreate} className="card space-y-4 p-5 sm:p-6">
          <h2 className="font-heading text-lg font-bold text-white">Create hiring announcement</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Project name</label>
              <input className="input-field" value={form.projectName} onChange={(e) => setForm({ ...form, projectName: e.target.value })} placeholder="e.g. The Last Light" />
            </div>
            <div>
              <label className="label">Hiring role</label>
              <input className="input-field" value={form.hiringRole} onChange={(e) => setForm({ ...form, hiringRole: e.target.value })} placeholder="e.g. Film Editor" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <textarea rows={4} className="input-field resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the role, expectations, and project style..." />
            </div>
            <div>
              <label className="label">Location</label>
              <input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City / Remote" />
            </div>
            <div>
              <label className="label">Application deadline</label>
              <input type="date" className="input-field" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
            </div>
            <div>
              <label className="label">Project start date</label>
              <input type="date" className="input-field" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label className="label">Project end date</label>
              <input type="date" className="input-field" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary">Publish announcement</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-5">
        {hirings.map((h) => {
          const poster = getUserById(h.postedBy);
          const apps = appsFor(h.id);
          const applied = myApplications.has(h.id);
          const mine = currentUser?.id === h.postedBy;
          const showApps = !!expandedApps[h.id];

          return (
            <div key={h.id} className="card p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip border-brand/30 bg-brand/10 text-brand">{h.hiringRole}</span>
                    {poster?.verified && <span className="chip text-emerald-300 border-emerald-500/30"><BadgeCheck className="mr-1 h-3 w-3" /> Verified production</span>}
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold text-white">{h.projectName}</h2>
                  <p className="mt-1 flex items-center gap-2 text-sm text-gray-400">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    {poster?.name || 'Production Team'}
                    {poster?.location ? <span className="text-gray-600">•</span> : null}
                    {poster?.location ? <span>{poster.location}</span> : null}
                  </p>
                </div>
                {poster && (
                  <div className="flex items-center gap-3">
                    <Avatar src={poster.avatar} name={poster.name} />
                  </div>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-300">{h.description}</p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-brand" />{h.location}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-brand" />{formatDate(h.startDate)} – {formatDate(h.endDate)}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-brand" />Apply by {formatDate(h.deadline)}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                {currentUser?.accountType === 'Talent' && (
                  applied ? (
                    <span className="btn-secondary !py-2 text-sm !text-emerald-300 !border-emerald-500/30">Applied</span>
                  ) : (
                    <button onClick={() => { setApplyOpen(applyOpen === h.id ? null : h.id); setError(''); setNotice(''); }} className="btn-primary !py-2 text-sm">
                      <Send className="h-4 w-4" /> {applyOpen === h.id ? 'Close' : 'Apply now'}
                    </button>
                  )
                )}

                {mine && isProduction && (
                  <button
                    onClick={() => setExpandedApps((p) => ({ ...p, [h.id]: !p[h.id] }))}
                    className="btn-secondary !py-2 text-sm"
                  >
                    <Users className="h-4 w-4" /> {showApps ? 'Hide' : 'View'} applications ({apps.length})
                  </button>
                )}

                {!mine && isProduction && (
                  <span className="text-xs text-gray-500">Posted by another production team.</span>
                )}
              </div>

              {applyOpen === h.id && !applied && (
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <label className="label">Message to the production team (optional)</label>
                  <textarea
                    rows={3}
                    className="input-field resize-none"
                    placeholder="Share a short note about your experience or link to your work..."
                    value={applyMsg}
                    onChange={(e) => setApplyMsg(e.target.value)}
                  />
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => onApply(h.id)} className="btn-primary !py-2 text-sm">Submit application</button>
                    <button onClick={() => setApplyOpen(null)} className="btn-secondary !py-2 text-sm">Cancel</button>
                  </div>
                </div>
              )}

              {mine && showApps && (
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="mb-3 text-sm font-semibold text-white">Applications</h3>
                  {apps.length === 0 ? (
                    <p className="text-sm text-gray-500">No applications yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {apps.map((app) => {
                        const applicant = getUserById(app.applicantId);
                        if (!applicant) return null;
                        return (
                          <div key={app.id} className="flex flex-col gap-3 rounded-lg border border-white/10 bg-black/20 p-3 sm:flex-row sm:items-start">
                            <Avatar src={applicant.avatar} name={applicant.name} />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="font-semibold text-white">{applicant.name}</span>
                                <span className="text-xs text-brand">{applicant.profession}</span>
                              </div>
                              <p className="text-xs text-gray-500">{applicant.location || 'Location not set'} · Applied {formatDate(app.createdAt)}</p>
                              {app.message && <p className="mt-2 text-sm text-gray-300">"{app.message}"</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {hirings.length === 0 && (
        <div className="card p-10 text-center text-gray-400">
          <Briefcase className="mx-auto mb-3 h-8 w-8 text-gray-600" />
          No hiring opportunities yet.
        </div>
      )}
    </div>
  );
}
