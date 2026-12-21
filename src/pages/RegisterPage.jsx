import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Film, Mail, Lock, User, Clapperboard, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', accountType: 'Talent' });
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = register(form);
    if (!res.ok) setError(res.error);
    else navigate('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f] px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(226,180,90,0.12),_transparent_55%)]" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-black shadow-lg">
            <Film className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-white">Join <span className="text-brand">TalentUp</span></h1>
          <p className="mt-2 text-sm text-gray-400">Showcase your craft. Connect with film creators.</p>
        </div>

        <div className="card p-6 sm:p-8">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="label">Account type</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'Talent', icon: Star, desc: 'Actor, editor, director...' },
                  { value: 'Production Team', icon: Clapperboard, desc: 'Hire & post projects' },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = form.accountType === opt.value;
                  return (
                    <button
                      type="button"
                      key={opt.value}
                      onClick={() => setForm({ ...form, accountType: opt.value })}
                      className={`rounded-xl border p-3 text-left transition ${active ? 'border-brand bg-brand/10' : 'border-white/10 bg-white/[0.03] hover:border-white/20'}`}
                    >
                      <Icon className={`mb-1.5 h-4 w-4 ${active ? 'text-brand' : 'text-gray-400'}`} />
                      <div className={`text-sm font-semibold ${active ? 'text-white' : 'text-gray-200'}`}>{opt.value}</div>
                      <div className="text-[11px] text-gray-500">{opt.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="label" htmlFor="name">Full name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <input id="name" className="input-field pl-10" placeholder="Your full name"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="email">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <input id="email" type="email" className="input-field pl-10" placeholder="you@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="password">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <input id="password" type="password" className="input-field pl-10" placeholder="At least 6 characters"
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </div>

            {error && <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}

            <button type="submit" className="btn-primary w-full">Create account</button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
