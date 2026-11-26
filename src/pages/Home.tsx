import { Link } from 'react-router-dom';
import { ArrowRight, Search, Settings, Cog, ShieldCheck, Wrench, BookOpen, Headset } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data';
import { useQuote } from '@/context/QuoteContext';

const pillars = [
  { icon: Settings, title: 'Précision technique', text: 'Tolérances et compatibilité vérifiées par famille de boîte.' },
  { icon: Cog, title: 'Composants fiables', text: 'Des pièces sélectionnées pour des résultats de réfection répétables.' },
  { icon: ShieldCheck, title: 'Expertise transmission', text: 'Organisé par constructeur, code et génération.' },
  { icon: Headset, title: 'Support professionnel', text: 'Assistance technique pour ateliers et reconditionneurs.' },
];

export default function Home() {
  const featured = products.slice(0, 4);
  const { add: addToQuote } = useQuote();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-deep lg:min-h-[640px]">
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, #9CCB40 0 1px, transparent 1px 28px), radial-gradient(900px 480px at 85% -10%, rgba(30,101,72,.9), transparent 65%)',
          }}
        />
        <div className="relative mx-auto w-full max-w-site px-4 py-28 sm:px-6">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-1.5 text-xs font-bold tracking-wide text-lime">
              <Wrench size={13} /> Pièces de transmission automatique
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              La précision à chaque passage.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              Des composants de réparation fiables et des solutions techniques pour boîtes automatiques.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57] hover:shadow-lg hover:shadow-lime/25"
              >
                Explorer le catalogue <ArrowRight size={18} />
              </Link>
              <Link
                to="/recherche-boite"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                <Search size={18} /> Trouver ma boîte
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Finder */}
      <section className="relative z-10 -mt-14 px-4 sm:px-6">
        <div className="mx-auto max-w-site rounded-3xl border border-grey bg-white p-7 shadow-2xl shadow-deep/15 lg:p-9">
          <h2 className="text-xl font-extrabold text-graph lg:text-2xl">Trouvez la bonne pièce pour votre boîte</h2>
          <p className="mt-1.5 text-sm text-mute">Recherchez par constructeur de boîte, code de boîte ou véhicule.</p>
          <form action="/recherche-boite" className="mt-5 flex flex-wrap gap-2.5">
            <select className="min-w-[180px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none" defaultValue="">
              <option value="" disabled>Constructeur de boîte</option>
              <option>ZF</option><option>Aisin</option><option>Jatco</option><option>GM</option><option>Mercedes-Benz</option>
            </select>
            <input
              name="q"
              placeholder="Code boîte (ex : AL4, 09G, 6HP26)"
              className="min-w-[180px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none"
            />
            <button className="rounded-full bg-mech px-8 py-3 font-bold text-white transition hover:bg-deep" type="submit">
              Rechercher
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-2xl font-extrabold text-graph lg:text-3xl">Catégories de produits</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/catalogue?cat=${encodeURIComponent(c.slug)}`}
              className="group rounded-2xl border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-xl hover:shadow-deep/10"
            >
              <svg viewBox="0 0 120 120" className="h-16 w-16 fill-none stroke-mech transition-transform duration-500 group-hover:rotate-90">
                <circle cx="60" cy="60" r="30" strokeWidth="10" strokeDasharray="8" opacity=".3" />
                <circle cx="60" cy="60" r="20" strokeWidth="4" />
              </svg>
              <h3 className="mt-4 font-bold text-graph">{c.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mute">{c.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-mech">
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
            <h2 className="text-2xl font-extrabold text-graph lg:text-3xl">Produits à la une</h2>
            <Link to="/catalogue" className="shrink-0 text-sm font-bold text-mech hover:underline">
              Tous les produits
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.ref} p={p} onAdd={addToQuote} />
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-2xl font-extrabold text-graph lg:text-3xl">Pourquoi TRANSTORK</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pl) => (
            <div key={pl.title} className="rounded-2xl border-t-[3px] border-lime border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-deep/10">
              <pl.icon className="text-mech" size={30} strokeWidth={1.8} />
              <h3 className="mt-4 font-bold text-graph">{pl.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{pl.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pro band */}
      <section className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-mech to-deep p-9 text-white lg:p-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold lg:text-3xl">Conçu pour les professionnels de la transmission.</h2>
            <p className="mt-2.5 leading-relaxed text-white/85">
              Inscrivez votre atelier pour demander des devis, enregistrer vos listes et accéder à la documentation.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57]"
          >
            Rejoindre le réseau <BookOpen size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
