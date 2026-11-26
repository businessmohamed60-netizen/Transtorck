import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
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
import { localizeCategory, useLocale } from '@/context/LocaleContext';



export default function Home() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const featured = products.slice(0, 4);
  const { add: addToQuote } = useQuote();
  const { locale, t } = useLocale();
  const pillars = [
    { icon: Settings, title: t('home.pillar.precision.title'), text: t('home.pillar.precision.text') },
    { icon: Cog, title: t('home.pillar.reliable.title'), text: t('home.pillar.reliable.text') },
    { icon: ShieldCheck, title: t('home.pillar.expertise.title'), text: t('home.pillar.expertise.text') },
    { icon: Headset, title: t('home.pillar.support.title'), text: t('home.pillar.support.text') },
  ];
  const stats = [
    { value: '600+', label: t('home.stat.references') },
    { value: '24', label: t('home.stat.families') },
    { value: '15', label: t('home.stat.experience') },
    { value: '48h', label: t('home.stat.shipping') },
  ];
  const heroSlides = [
    { src: '/TANSTORCK_Transmission_Parts_Showcase copy 2.png', alt: t('card.presentation') },
    { src: '/TRANSTORK_Transmission_Engineering_Team.png', alt: t('home.heroBadge') },
  ];
  const steps = [
    { icon: Search, title: t('home.step.identify.title'), text: t('home.step.identify.text') },
    { icon: Wrench, title: t('home.step.kit.title'), text: t('home.step.kit.text') },
    { icon: Quote, title: t('home.step.quote.title'), text: t('home.step.quote.text') },
    { icon: Truck, title: t('home.step.delivery.title'), text: t('home.step.delivery.text') },
  ];
  const localizedCategories = categories.map((category) => localizeCategory(category, locale));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const showHeroSlide = (index: number) => {
    setActiveHeroSlide((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[720px] overflow-hidden bg-deep text-white lg:min-h-[680px]">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={index === activeHeroSlide ? slide.alt : ''}
            aria-hidden={index !== activeHeroSlide}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 lg:left-[35%] lg:w-[65%] ${index === activeHeroSlide ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/95 to-deep/40 lg:from-deep lg:via-deep/90 lg:to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(16,45,36,.98)_0%,rgba(16,45,36,.82)_38%,transparent_72%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-lime" />

        <div className="relative mx-auto flex min-h-[720px] max-w-site items-center px-4 pb-32 pt-28 sm:px-6 lg:min-h-[680px] lg:pb-28">
          <div className="max-w-[620px] animate-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/45 bg-deep/40 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-lime backdrop-blur-sm">
                <Sparkles size={13} /> {t('home.heroBadge')}
              </span>
              <span className="text-xs font-semibold text-white/55">{t('home.since')}</span>
            </div>
            <h1 className="mt-7 max-w-xl font-display text-5xl font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl lg:text-[76px]">
              {t('home.heroTitle')}
              <span className="block text-lime">{t('home.heroTitleAccent')}</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
              {t('home.heroText')}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/catalogue"
                className="group inline-flex items-center gap-2 rounded-xl bg-lime px-6 py-3.5 text-sm font-extrabold text-deep transition duration-300 hover:-translate-y-0.5 hover:bg-[#b0dc57] hover:shadow-xl hover:shadow-lime/20"
              >
                {t('home.explore')}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/recherche-boite"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
              >
                <Search size={18} /> {t('home.findBox')}
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-white/65">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-lime" /> {t('home.professionalQuality')}</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-lime" /> {t('home.fastShipping')}</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-lime" /> {t('home.workshopAdvice')}</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[104px] right-4 z-10 flex items-center gap-2 sm:right-6 lg:bottom-[96px] lg:right-10">
          <span className="mr-1 text-xs font-bold tracking-[0.14em] text-white/70">0{activeHeroSlide + 1} / 0{heroSlides.length}</span>
          <button
            type="button"
            onClick={() => showHeroSlide(activeHeroSlide - 1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-deep/55 text-white backdrop-blur-sm transition hover:border-lime hover:text-lime"
            aria-label={t('home.previousImage')}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => showHeroSlide(activeHeroSlide + 1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-deep/55 text-white backdrop-blur-sm transition hover:border-lime hover:text-lime"
            aria-label={t('home.nextImage')}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-deep/80 backdrop-blur-xl">
          <div className="mx-auto grid max-w-site grid-cols-2 divide-x divide-white/10 px-4 sm:grid-cols-4 sm:divide-x sm:px-6">
            {stats.map((s) => (
              <div key={s.label} className="px-3 py-4 first:pl-0 sm:px-5 sm:py-5 lg:first:pl-0">
                <div className="font-display text-2xl font-bold text-lime sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-[11px] font-medium leading-4 text-white/60 sm:text-xs">{s.label}</div>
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
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-graph lg:text-2xl">{t('home.findPart')}</h2>
              <p className="mt-0.5 text-sm text-mute">{t('home.findPartHint')}</p>
            </div>
          </div>
          <form action="/recherche-boite" className="mt-5 flex flex-wrap gap-2.5">
            <select className="min-w-[180px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm font-medium text-graph transition focus:border-mech focus:ring-2 focus:ring-mech/20 focus:outline-none" defaultValue="">
              <option value="" disabled>{t('home.boxManufacturer')}</option>
              {manufacturers.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <input
              name="q"
              placeholder={t('home.boxCode')}
              className="min-w-[180px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm font-medium text-graph transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/20 focus:outline-none"
            />
            <button className="group inline-flex items-center gap-2 rounded-full bg-mech px-8 py-3 font-bold text-white transition hover:bg-deep" type="submit">
              {t('home.search')}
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
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('home.categories')}</h2>
          </div>
          <Link to="/catalogue" className="shrink-0 text-sm font-bold text-mech hover:underline">
            {t('home.seeAll')}
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {localizedCategories.map((c, index) => (
            <Link
              key={c.slug}
              to={`/catalogue?cat=${encodeURIComponent(c.slug)}`}
              className="group relative overflow-hidden rounded-2xl border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-xl hover:shadow-deep/10"
            >
              <div className="absolute right-4 top-4 text-7xl font-display font-bold text-grey transition-colors group-hover:text-lime/30">
                {String(index + 1).padStart(2, '0')}
              </div>
              <svg viewBox="0 0 120 120" className="relative h-14 w-14 fill-none stroke-mech transition-transform duration-500 group-hover:rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="30" strokeWidth="10" strokeDasharray="8" opacity=".3" />
                <circle cx="60" cy="60" r="20" strokeWidth="4" />
              </svg>
              <h3 className="relative mt-4 font-bold text-graph">{c.name}</h3>
              <p className="relative mt-1 text-sm leading-relaxed text-mute">{c.description}</p>
              <span className="relative mt-3 inline-flex items-center gap-1 text-sm font-bold text-mech">
                {t('home.viewDetail')} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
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
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('home.featuredTitle')}</h2>
            </div>
            <Link to="/catalogue" className="shrink-0 text-sm font-bold text-mech hover:underline">
              {t('home.allProducts')}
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
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('home.processTitle')}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-mute">{t('home.processText')}</p>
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
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('home.whyTitle')}</h2>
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
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight lg:text-4xl">{t('home.proTitle')}</h2>
              <p className="mt-3 leading-relaxed text-white/85">
                {t('home.proText')}
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57]"
            >
              {t('home.joinNetwork')} <BookOpen size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
