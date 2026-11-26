import { useMemo, useState } from 'react';
import { BadgeCheck, BookOpen, CheckCircle2, ClipboardList, FileText, Gauge, Network, Search, ShieldCheck, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '@/context/LocaleContext';

export default function Bibliotheque() {
  const { t } = useLocale();
  const [query, setQuery] = useState('');
  const resources = [
    { icon: FileText, title: t('library.documentation.title'), text: t('library.documentation.text') },
    { icon: ClipboardList, title: t('library.guides.title'), text: t('library.guides.text') },
    { icon: Network, title: t('library.diagrams.title'), text: t('library.diagrams.text') },
    { icon: BookOpen, title: t('library.specs.title'), text: t('library.specs.text') },
    { icon: Gauge, title: t('library.testing.title'), text: t('library.testing.text') },
    { icon: BadgeCheck, title: t('library.compatibility.title'), text: t('library.compatibility.text') },
  ];
  const filteredResources = useMemo(() => resources.filter((resource) => `${resource.title} ${resource.text}`.toLowerCase().includes(query.toLowerCase().trim())), [query, resources]);
  const families = [
    { code: 'AL4 / DP0', text: t('library.family.al4') },
    { code: '09G / TF-60SN', text: t('library.family.09g') },
    { code: 'ZF 6HP', text: t('library.family.zf') },
    { code: '722.6', text: t('library.family.722') },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-deep pb-16 pt-28 text-white lg:pb-20 lg:pt-36">
        <img src="/TRANSTORK_Engineering_Catalog_Workspace_(1).png" alt={t('library.title')} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
        <div className="absolute inset-0 bg-deep/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/65 to-deep/10" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-lime/70" />
        <div className="relative mx-auto max-w-site px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-lime"><BookOpen size={15} /> {t('library.heroEyebrow')}</span>
            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">{t('library.heroTitle')}</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">{t('library.heroText')}</p>
          </div>
          <div className="mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[['600+', t('library.metric.references')], ['24', t('library.metric.families')], ['4', t('library.metric.formats')], ['24/7', t('library.metric.support')]].map(([value, label]) => <div key={label} className="rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm"><strong className="font-display text-2xl text-lime">{value}</strong><span className="mt-1 block text-xs leading-5 text-white/65">{label}</span></div>)}
          </div>
        </div>
      </section>

      <main>
        <section className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl"><span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('library.resourceEyebrow')}</span><h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('library.resourceTitle')}</h2><p className="mt-3 leading-7 text-mute">{t('library.resourceText')}</p></div>
            <label className="relative block w-full lg:max-w-sm"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('library.searchPlaceholder')} className="w-full rounded-full border border-grey bg-white py-3.5 pl-11 pr-5 text-sm text-graph shadow-sm outline-none transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/15" /></label>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => <article key={resource.title} className="group relative overflow-hidden rounded-2xl border border-grey bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-xl hover:shadow-deep/10"><div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-lime/10 transition group-hover:bg-lime/20" /><span className="relative grid h-12 w-12 place-items-center rounded-xl bg-mech/10 text-mech"><resource.icon size={24} strokeWidth={1.8} /></span><h3 className="relative mt-5 font-display text-xl font-bold text-graph">{resource.title}</h3><p className="relative mt-3 min-h-[76px] text-sm leading-7 text-mute">{resource.text}</p><Link to="/contact" className="relative mt-5 inline-flex items-center gap-2 text-sm font-bold text-mech transition hover:text-deep">{t('library.requestAccess')} <Wrench size={15} /></Link></article>)}
          </div>
          {filteredResources.length === 0 && <div className="mt-8 rounded-2xl border-2 border-dashed border-grey py-14 text-center text-mute"><Search className="mx-auto mb-3 text-mech" size={32} /><p className="font-semibold">{t('library.noResults')}</p></div>}
        </section>

        <section className="bg-soft py-14 lg:py-20">
          <div className="mx-auto max-w-site px-4 sm:px-6"><div className="max-w-2xl"><span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('library.familyEyebrow')}</span><h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('library.familyTitle')}</h2><p className="mt-3 leading-7 text-mute">{t('library.familyText')}</p></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{families.map((family) => <Link key={family.code} to={`/recherche-boite?q=${encodeURIComponent(family.code.split(' / ')[0])}`} className="group rounded-2xl border border-grey bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-lg"><div className="flex items-center justify-between"><span className="font-display text-lg font-bold text-mech">{family.code}</span><CheckCircle2 size={18} className="text-lime transition group-hover:scale-110" /></div><p className="mt-3 text-sm leading-6 text-mute">{family.text}</p><span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.12em] text-mech">{t('library.exploreFamily')}</span></Link>)}</div></div>
        </section>

        <section className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20"><div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-mech to-deep p-8 text-white lg:p-12"><div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-lime/20 blur-3xl" /><div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center"><div className="max-w-2xl"><span className="text-xs font-bold uppercase tracking-[0.18em] text-lime"><ShieldCheck className="mr-2 inline-block" size={14} /> {t('library.supportEyebrow')}</span><h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight lg:text-4xl">{t('library.supportTitle')}</h2><p className="mt-4 leading-7 text-white/75">{t('library.supportText')}</p></div><Link to="/contact" className="inline-flex shrink-0 items-center justify-center rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57]">{t('library.supportButton')}</Link></div></div></section>
      </main>
    </>
  );
}
