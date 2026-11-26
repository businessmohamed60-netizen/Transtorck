import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Factory, Filter, Gauge, RotateCcw, Search, Settings2, ShieldCheck, SlidersHorizontal, Wrench } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '@/components/ProductCard';
import { products, manufacturers } from '@/data';
import { useLocale } from '@/context/LocaleContext';

const transmissionTypes = ['AT4', 'AT5', 'AT6', 'AT8', 'CVT'];
const popularFamilies = [
  { code: 'AL4', label: 'AL4 / DP0', description: 'Peugeot, Citroën, Renault' },
  { code: '09G', label: '09G / TF-60SN', description: 'Volkswagen, Audi, Skoda' },
  { code: '6HP26', label: 'ZF 6HP', description: 'BMW, Jaguar, Land Rover' },
  { code: '722.6', label: '722.6', description: 'Mercedes-Benz, Chrysler' },
];

export default function RechercheBoite() {
  const [searchParams] = useSearchParams();
  const [manufacturer, setManufacturer] = useState('');
  const [code, setCode] = useState(searchParams.get('q') ?? '');
  const [vehicle, setVehicle] = useState('');
  const [boxType, setBoxType] = useState('');
  const [submitted, setSubmitted] = useState(Boolean(searchParams.get('q')));
  const { t } = useLocale();

  const results = useMemo(() => products.filter((product) => {
    const searchable = `${product.boxCode} ${product.name} ${product.vehicle} ${product.manufacturer}`.toLowerCase();
    return (!manufacturer || product.manufacturer === manufacturer)
      && (!code || searchable.includes(code.toLowerCase().trim()))
      && (!vehicle || product.vehicle.toLowerCase().includes(vehicle.toLowerCase().trim()))
      && (!boxType || product.boxType === boxType);
  }), [manufacturer, code, vehicle, boxType]);

  const clearFilters = () => {
    setManufacturer('');
    setCode('');
    setVehicle('');
    setBoxType('');
    setSubmitted(false);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-deep pb-20 pt-28 text-white lg:pb-24 lg:pt-36">
        <img src="/TRANSTORK_Transmission_Search_Workspace.png" alt={t('finder.title')} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
        <div className="absolute inset-0 bg-deep/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/65 to-deep/10" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-lime/80" />
        <div className="relative mx-auto max-w-site px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-lime"><Search size={15} /> TRANSTORK / Identification guidée</span>
            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">{t('finder.title')}</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/85 sm:text-lg">{t('finder.description')} Identifiez rapidement les pièces adaptées à votre intervention.</p>
          </div>
          <div className="mt-9 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [<Search size={19} />, 'Recherche par code'],
              [<Factory size={19} />, 'Constructeurs couverts'],
              [<CheckCircle2 size={19} />, 'Compatibilité vérifiée'],
              [<Wrench size={19} />, 'Support atelier'],
            ].map(([icon, label]) => <div key={label as string} className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.1] px-3 py-3 text-xs font-semibold text-white/85 backdrop-blur-sm">{icon}<span>{label}</span></div>)}
          </div>
        </div>
      </section>

      <main className="bg-soft">
        <section className="relative mx-auto -mt-8 max-w-site px-4 sm:px-6">
          <div className="relative rounded-3xl border border-grey bg-white p-5 shadow-2xl shadow-deep/10 sm:p-7 lg:p-9">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div><span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">Recherche professionnelle</span><h2 className="mt-2 font-display text-2xl font-bold text-graph sm:text-3xl">Trouvez la bonne transmission</h2></div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-mute"><ShieldCheck size={16} className="text-mech" /> Résultats sélectionnés pour les ateliers</span>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-mute">Constructeur</span><select value={manufacturer} onChange={(event) => setManufacturer(event.target.value)} className="w-full rounded-xl border-[1.5px] border-[#cfd9d3] bg-white px-4 py-3.5 text-sm text-graph outline-none transition focus:border-mech focus:ring-2 focus:ring-mech/10"><option value="">{t('finder.allManufacturers')}</option>{manufacturers.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
                <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-mute">Code boîte / référence</span><input value={code} onChange={(event) => setCode(event.target.value)} placeholder={t('finder.codePlaceholder')} className="w-full rounded-xl border-[1.5px] border-[#cfd9d3] bg-white px-4 py-3.5 text-sm text-graph outline-none transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/10" /></label>
                <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-mute">Véhicule</span><input value={vehicle} onChange={(event) => setVehicle(event.target.value)} placeholder={t('finder.vehiclePlaceholder')} className="w-full rounded-xl border-[1.5px] border-[#cfd9d3] bg-white px-4 py-3.5 text-sm text-graph outline-none transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/10" /></label>
                <label className="block"><span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-mute">Type de boîte</span><select value={boxType} onChange={(event) => setBoxType(event.target.value)} className="w-full rounded-xl border-[1.5px] border-[#cfd9d3] bg-white px-4 py-3.5 text-sm text-graph outline-none transition focus:border-mech focus:ring-2 focus:ring-mech/10"><option value="">Tous les types</option>{transmissionTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end"><button type="button" onClick={clearFilters} className="inline-flex items-center justify-center gap-2 rounded-xl border border-grey px-5 py-3 text-sm font-bold text-mute transition hover:border-mech/30 hover:text-mech"><RotateCcw size={16} /> Réinitialiser</button><button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-mech px-7 py-3 text-sm font-bold text-white transition hover:bg-deep hover:shadow-lg hover:shadow-mech/20"><Search size={17} /> {t('finder.search')}</button></div>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">Accès rapide</span><h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph">Familles populaires</h2><p className="mt-2 max-w-xl text-sm leading-7 text-mute">Commencez par une famille de transmission fréquemment recherchée.</p></div><Link to="/catalogue" className="inline-flex items-center gap-2 text-sm font-bold text-mech transition hover:text-deep">Voir le catalogue <ArrowRight size={16} /></Link></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{popularFamilies.map((family) => <button key={family.code} type="button" onClick={() => { setCode(family.code); setSubmitted(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="group rounded-2xl border border-grey bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-lg"><div className="flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-mech/10 text-mech"><Gauge size={20} /></span><ArrowRight size={17} className="text-mute transition group-hover:translate-x-1 group-hover:text-mech" /></div><strong className="mt-5 block font-display text-xl text-graph">{family.label}</strong><span className="mt-1 block text-sm text-mute">{family.description}</span></button>)}</div>
        </section>

        {submitted && <section className="border-t border-grey bg-white"><div className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-mech"><SlidersHorizontal size={15} /> Résultats de recherche</div><h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-graph">Pièces compatibles</h2><p className="mt-2 text-sm text-mute">{results.length} {results.length === 1 ? t('finder.results') : t('finder.resultsPlural')} selon vos critères.</p></div><button type="button" onClick={clearFilters} className="inline-flex items-center gap-2 text-sm font-bold text-mech hover:text-deep"><Filter size={16} /> Modifier les critères</button></div>{results.length === 0 ? <div className="mt-8 rounded-2xl border-2 border-dashed border-grey py-16 text-center text-mute"><Settings2 className="mx-auto mb-3 text-mech" size={32} /><p className="font-semibold">{t('finder.empty')}</p><p className="mt-2 text-sm">Essayez un autre code ou retirez un filtre.</p></div> : <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{results.map((product) => <ProductCard key={product.ref} p={product} />)}</div>}</div></section>}
      </main>
    </>
  );
}
