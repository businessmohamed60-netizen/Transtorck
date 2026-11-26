import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Settings,
  Cog,
  ShieldCheck,
  Wrench,
  BookOpen,
  Headset,
  Gauge,
  Sparkles,
  Truck,
  CheckCircle2,
  Quote,
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories, manufacturers } from '@/data';
import { useQuote } from '@/context/QuoteContext';
import { useLocale } from '@/context/LocaleContext';

const pillars = [
  { icon: Settings, title: 'Précision technique', text: 'Tolérances et compatibilité vérifiées par famille de boîte.' },
  { icon: Cog, title: 'Composants fiables', text: 'Des pièces sélectionnées pour des résultats de réfection répétables.' },
  { icon: ShieldCheck, title: 'Expertise transmission', text: 'Organisé par constructeur, code et génération.' },
  { icon: Headset, title: 'Support professionnel', text: 'Assistance technique pour ateliers et reconditionneurs.' },
];

const stats = [
  { value: '600+', label: 'Références en catalogue' },
  { value: '24', label: 'Familles de boîtes couvertes' },
  { value: '15', label: "Ans d'expertise transmission" },
  { value: '48h', label: 'Expédition ateliers' },
];

const steps = [
  { icon: Search, title: 'Identifiez votre boîte', text: 'Recherchez par constructeur, code boîte ou véhicule.' },
  { icon: Wrench, title: 'Composez votre kit', text: 'Sélectionnez les composants adaptés à votre réfection.' },
  { icon: Quote, title: 'Demandez un devis', text: 'Recevez une offre détaillée sous 24h pour votre atelier.' },
  { icon: Truck, title: 'Recevez sous 48h', text: 'Livraison express vers les ateliers partenaires.' },
];

export default function Home() {
  const featured = products.slice(0, 4);
  const { add: addToQuote } = useQuote();
  const { t } = useLocale();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[640px] items-center overflow-hidden bg-deep lg:min-h-[720px]">
        {/* layered backgrounds */}
        <div className="absolute inset-0 bg-gradient-to-br from-deep via-[#0c241d] to-[#0a1f19]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#9CCB40 1px, transparent 1px), linear-gradient(90deg, #9CCB40 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div
          className="absolute -right-40 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 rounded-full opacity-40 blur-3xl lg:block"
          style={{ background: 'radial-gradient(circle, rgba(30,101,72,0.55), transparent 70%)' }}
        />
        <div
          className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(156,203,64,0.4), transparent 70%)' }}
        />

        {/* decorative gear */}
        <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 opacity-20 lg:block">
          <svg viewBox="0 0 240 240" className="h-[440px] w-[440px] fill-none stroke-lime" aria-hidden="true">
            <circle cx="120" cy="120" r="96" strokeWidth="2" strokeDasharray="4 8" />
            <circle cx="120" cy="120" r="72" strokeWidth="3" />
            <circle cx="120" cy="120" r="48" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="120" cy="120" r="24" strokeWidth="4" />
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * Math.PI) / 6;
              const x1 = 120 + Math.cos(a) * 96;
              const y1 = 120 + Math.sin(a) * 96;
              const x2 = 120 + Math.cos(a) * 108;
              const y2 = 120 + Math.sin(a) * 108;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="4" />;
            })}
          </svg>
        </div>

        <div className="relative mx-auto w-full max-w-site px-4 py-28 sm:px-6">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-1.5 text-xs font-bold tracking-wide text-lime">
              <Sparkles size={13} /> Pièces de transmission automatique
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              La précision à<br />
              <span className="text-lime">chaque passage.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Des composants de réparation fiables et des solutions techniques pour boîtes automatiques — organisés par constructeur, code et génération.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/catalogue"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57] hover:shadow-lg hover:shadow-lime/25"
              >
                Explorer le catalogue
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/recherche-boite"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-bold text-white transition hover:bg-white/10 hover:border-white/40"
              >
                <Search size={18} /> Trouver ma boîte
              </Link>
            </div>

            {/* trust row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-white/55">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-lime/80" /> Qualité équipementier</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-lime/80" /> Expédition 48h</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-lime/80" /> Support atelier</span>
            </div>
          </div>
        </div>

        {/* stats bar */}
        <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-deep/60 backdrop-blur-md">
          <div className="mx-auto grid max-w-site grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-5 text-center lg:text-left">
                <div className="font-display text-3xl font-bold text-lime">{s.value}</div>
                <div className="mt-0.5 text-xs font-medium text-white/65">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finder */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6">
        <div className="mx-auto max-w-site rounded-3xl border border-grey bg-white p-7 shadow-2xl shadow-deep/15 lg:p-9">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime/15 text-mech"><Gauge size={20} /></span>
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-graph lg:text-2xl">Trouvez la bonne pièce</h2>
              <p className="mt-0.5 text-sm text-mute">Recherchez par constructeur de boîte, code de boîte ou véhicule.</p>
            </div>
          </div>
          <form action="/recherche-boite" className="mt-5 flex flex-wrap gap-2.5">
            <select className="min-w-[180px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm font-medium text-graph transition focus:border-mech focus:ring-2 focus:ring-mech/20 focus:outline-none" defaultValue="">
              <option value="" disabled>Constructeur de boîte</option>
              {manufacturers.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <input
              name="q"
              placeholder="Code boîte (ex : AL4, 09G, 6HP26)"
              className="min-w-[180px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm font-medium text-graph transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/20 focus:outline-none"
            />
            <button className="group inline-flex items-center gap-2 rounded-full bg-mech px-8 py-3 font-bold text-white transition hover:bg-deep" type="submit">
              Rechercher
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('home.catalogue')}</span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">Catégories de produits</h2>
          </div>
          <Link to="/catalogue" className="shrink-0 text-sm font-bold text-mech hover:underline">
            Tout voir
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/catalogue?cat=${encodeURIComponent(c.slug)}`}
              className="group relative overflow-hidden rounded-2xl border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-xl hover:shadow-deep/10"
            >
              <div className="absolute right-4 top-4 text-7xl font-display font-bold text-grey transition-colors group-hover:text-lime/30">
                {String(categories.indexOf(c) + 1).padStart(2, '0')}
              </div>
              <svg viewBox="0 0 120 120" className="relative h-14 w-14 fill-none stroke-mech transition-transform duration-500 group-hover:rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="30" strokeWidth="10" strokeDasharray="8" opacity=".3" />
                <circle cx="60" cy="60" r="20" strokeWidth="4" />
              </svg>
              <h3 className="relative mt-4 font-bold text-graph">{c.name}</h3>
              <p className="relative mt-1 text-sm leading-relaxed text-mute">{c.description}</p>
              <span className="relative mt-3 inline-flex items-center gap-1 text-sm font-bold text-mech">
                Voir le détail <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('home.featured')}</span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">Produits à la une</h2>
            </div>
            <Link to="/catalogue" className="shrink-0 text-sm font-bold text-mech hover:underline">
              Tous les produits
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.ref} p={p} onAdd={addToQuote} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:py-20">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('home.process')}</span>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">De la recherche à la livraison</h2>
          <p className="mx-auto mt-3 max-w-2xl text-mute">Un parcours simple et rapide pour les ateliers et reconditionneurs de transmissions automatiques.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-deep/10">
              <span className="absolute right-5 top-5 font-display text-2xl font-bold text-lime/40">0{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-mech/10 text-mech"><s.icon size={24} strokeWidth={1.8} /></span>
              <h3 className="mt-4 font-bold text-graph">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-soft py-16 lg:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('home.whyUs')}</span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">Pourquoi TRANSTORK</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pl) => (
              <div key={pl.title} className="rounded-2xl border-t-[3px] border-lime border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-deep/10">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-mech/10 text-mech"><pl.icon size={24} strokeWidth={1.8} /></span>
                <h3 className="mt-4 font-bold text-graph">{pl.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{pl.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro band */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-mech to-deep p-9 text-white lg:p-14">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime/20 blur-3xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight lg:text-4xl">Conçu pour les professionnels de la transmission.</h2>
              <p className="mt-3 leading-relaxed text-white/85">
                Inscrivez votre atelier pour demander des devis, enregistrer vos listes et accéder à la documentation technique.
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57]"
            >
              Rejoindre le réseau <BookOpen size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
