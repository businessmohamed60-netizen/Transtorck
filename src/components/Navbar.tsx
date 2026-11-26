import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, FileText, Lock } from 'lucide-react';
import { useQuote } from '@/context/QuoteContext';
import { useLocale, type Locale } from '@/context/LocaleContext';

const linkKeys = [
  { to: '/', key: 'nav.home' as const },
  { to: '/catalogue', key: 'nav.catalogue' as const },
  { to: '/recherche-boite', key: 'nav.finder' as const },
  { to: '/bibliotheque', key: 'nav.library' as const },
  { to: '/a-propos', key: 'nav.about' as const },
  { to: '/contact', key: 'nav.contact' as const },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { count } = useQuote();
  const { locale, setLocale, t } = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-white/10 bg-deep/95 shadow-lg shadow-deep/30 backdrop-blur-xl' : 'bg-gradient-to-b from-deep/90 to-deep/50 backdrop-blur-md'}`}>
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="flex h-[68px] items-center gap-3 lg:h-[76px] lg:gap-6">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5 text-white">
            <span className="relative grid h-9 w-9 place-items-center rounded-full border-[4px] border-lime border-t-transparent transition-transform duration-500 group-hover:rotate-180"><span className="h-2 w-2 rounded-full bg-lime" /></span>
            <span className="leading-none"><span className="block font-display text-[1.65rem] font-bold uppercase tracking-[0.08em]">TRANSTORK</span><span className="hidden text-[8px] font-bold uppercase tracking-[0.24em] text-lime/80 sm:block">Automatic transmission parts</span></span>
          </Link>

          <nav className="hidden items-center rounded-2xl border border-white/10 bg-white/[0.06] p-1 xl:flex">
            {linkKeys.map((link) => (
              <Link key={link.to} to={link.to} className={`rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors ${location.pathname === link.to ? 'text-white shadow-[inset_0_-2px_0_0_var(--tw-shadow-color)] shadow-lime' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}>
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-2.5 md:flex">
            <div className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.08] text-sm text-white">
              <Globe size={15} className="ml-2.5 text-white/60" />
              <select aria-label={t('nav.language')} value={locale} onChange={(event) => setLocale(event.target.value as Locale)} className="cursor-pointer bg-transparent py-2 pl-1.5 pr-2 text-white focus:outline-none [&>option]:text-graph">
                <option value="fr">FR</option><option value="en">EN</option><option value="ar">AR</option>
              </select>
            </div>
            <Link to="/admin" aria-label={t('nav.admin')} title={t('nav.admin')} className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-white/75 transition hover:bg-white/15 hover:text-lime"><Lock size={16} /></Link>
            <Link to="/devis" className="inline-flex items-center gap-2 rounded-xl bg-lime px-4 py-2.5 text-sm font-extrabold text-deep transition hover:bg-[#b0dc57] hover:shadow-lg hover:shadow-lime/25"><FileText size={15} />{t('nav.quote')}<span className="grid min-w-5 place-items-center rounded-md bg-deep px-1.5 py-0.5 text-xs font-extrabold text-lime">{count}</span></Link>
          </div>

          <button className="ml-auto rounded-xl border border-white/20 bg-white/10 p-2.5 text-white transition hover:bg-white/15 md:hidden" onClick={() => setOpen((current) => !current)} aria-label={t('nav.menu')} aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>

      <div className={`overflow-hidden border-t border-white/10 bg-deep/98 backdrop-blur-xl transition-[max-height] duration-300 md:hidden ${open ? 'max-h-[500px]' : 'max-h-0'}`}>
        <nav className="flex flex-col px-4 pb-5 pt-2">
          {linkKeys.map((link) => <Link key={link.to} to={link.to} className={`rounded-lg px-3 py-2.5 text-sm font-medium ${location.pathname === link.to ? 'bg-white/10 text-lime' : 'text-white/80'}`}>{t(link.key)}</Link>)}
          <div className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-4">
            <select aria-label={t('nav.language')} value={locale} onChange={(event) => setLocale(event.target.value as Locale)} className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5 text-sm text-white [&>option]:text-graph"><option value="fr">FR</option><option value="en">EN</option><option value="ar">AR</option></select>
            <Link to="/admin" className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white/80" aria-label={t('nav.admin')}><Lock size={17} /></Link>
            <Link to="/devis" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-lime px-4 py-2.5 text-sm font-bold text-deep"><FileText size={15} />{t('nav.quoteList')}<span className="rounded-full bg-deep px-2 py-0.5 text-xs text-lime">{count}</span></Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
