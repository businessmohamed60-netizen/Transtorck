import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, User, ArrowLeft, ShieldAlert } from 'lucide-react';

export default function AdminLogin() {
  const [error, setError] = useState('');
  const [locked, setLocked] = useState(false);
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const username = String(fd.get('username') ?? '');
    const password = String(fd.get('password') ?? '');

    if (username === 'admin' && password === 'transtork2024') {
      sessionStorage.setItem('transtork_admin', username);
      navigate('/admin');
    } else {
      setError('Identifiants incorrects.');
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-deep px-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(900px 480px at 85% -10%, rgba(30,101,72,.7), transparent 65%)' }}
      />
      <div className="relative w-full max-w-md animate-fade-up">
        <Link to="/" className="mb-5 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-lime">
          <ArrowLeft size={15} /> Retour au site
        </Link>
        <div className="rounded-3xl bg-white p-9 shadow-2xl shadow-black/40">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-7 w-7 rounded-full border-4 border-lime border-t-transparent" />
            <span className="text-lg font-extrabold tracking-[0.12em] text-deep">TRANSTORK</span>
          </div>
          <h1 className="mt-4 text-center text-xl font-extrabold text-graph">Administration</h1>

          {locked && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#fbe4e4] px-4 py-3 text-sm font-semibold text-[#8f2c2c]">
              <ShieldAlert size={16} /> Trop de tentatives. Patientez 5 minutes.
            </div>
          )}
          {error && !locked && (
            <div className="mt-4 rounded-xl bg-[#fbe4e4] px-4 py-3 text-sm font-semibold text-[#8f2c2c]">{error}</div>
          )}

          <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
            <label className="grid gap-1.5 text-sm font-semibold text-graph">
              Utilisateur
              <span className="flex items-center gap-2 rounded-xl border-[1.5px] border-[#cfd9d3] px-3.5 focus-within:border-mech">
                <User size={16} className="text-mute" />
                <input name="username" required autoComplete="username" className="w-full bg-transparent py-2.5 font-normal focus:outline-none" />
              </span>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-graph">
              Mot de passe
              <span className="flex items-center gap-2 rounded-xl border-[1.5px] border-[#cfd9d3] px-3.5 focus-within:border-mech">
                <Lock size={16} className="text-mute" />
                <input name="password" type="password" required autoComplete="current-password" className="w-full bg-transparent py-2.5 font-normal focus:outline-none" />
              </span>
            </label>
            <button className="mt-1 w-full rounded-full bg-mech py-3 font-bold text-white transition hover:bg-deep">
              Se connecter
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-relaxed text-mute">
            Démonstration : utilisateur <b className="text-graph">admin</b>, mot de passe{' '}
            <b className="text-graph">transtork2024</b>.
          </p>
        </div>
      </div>
    </div>
  );
}
