import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories, manufacturers } from '@/data';
import { useQuote } from '@/context/QuoteContext';
import { useLocale } from '@/context/LocaleContext';

const boxTypes = ['AT4', 'AT5', 'AT6', 'AT8', 'CVT'];
const availabilityOptions = ['En stock', 'Sur demande'];

type FilterSelectProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-mute">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-xl border border-grey bg-soft px-3.5 py-3 text-sm font-semibold text-graph outline-none transition focus:border-mech focus:ring-2 focus:ring-mech/15">
        <option value="">Tous</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const { t } = useLocale();
  const { add: addToQuote } = useQuote();
  const query = params.get('q') ?? '';
  const category = params.get('cat') ?? '';
  const manufacturer = params.get('fab') ?? '';
  const boxType = params.get('type') ?? '';
  const availability = params.get('availability') ?? '';
  const sort = params.get('sort') ?? 'featured';

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const clearFilters = () => setParams(new URLSearchParams(), { replace: true });
  const activeFilters = [
    query && { key: 'q', label: `Recherche : ${query}` },
    category && { key: 'cat', label: categories.find((item) => item.slug === category)?.name ?? category },
    manufacturer && { key: 'fab', label: manufacturer },
    boxType && { key: 'type', label: boxType },
    availability && { key: 'availability', label: availability },
  ].filter(Boolean) as { key: string; label: string }[];

  const filtered = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const result = products.filter((product) => {
      const searchable = `${product.ref} ${product.name} ${product.boxCode} ${product.vehicle} ${product.manufacturer}`.toLowerCase();
      return (!normalizedQuery || searchable.includes(normalizedQuery))
        && (!category || product.category === category)
        && (!manufacturer || product.manufacturer === manufacturer)
        && (!boxType || product.boxType === boxType)
        && (!availability || product.availability === availability);
    });

    return [...result].sort((first, second) => {
      if (sort === 'name') return first.name.localeCompare(second.name);
      if (sort === 'availability') return first.availability.localeCompare(second.availability);
      return first.ref.localeCompare(second.ref);
    });
  }, [availability, boxType, category, manufacturer, query, sort]);

  const activeCategory = categories.find((item) => item.slug === category);

  return (
    <>
      <section className="relative overflow-hidden bg-deep pb-16 pt-14 text-white lg:pb-20 lg:pt-20">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#9CCB40 1px, transparent 1px), linear-gradient(90deg, #9CCB40 1px, transparent 1px)', backgroundSize: '42px 42px' }} />
        <div className="relative mx-auto max-w-site px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime">TRANSTORK / Pièces professionnelles</span>
          <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-tight lg:text-6xl">{activeCategory?.name ?? t('catalogue.title')}</h1>
          <p className="mt-4 max-w-xl text-white/70">{activeCategory?.description ?? t('catalogue.description')}</p>
        </div>
      </section>

      <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mech">Recherche avancée</p>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase text-graph lg:text-3xl">Trouvez la bonne référence</h2>
          </div>
          <div className="rounded-full bg-lime/15 px-4 py-2 text-sm font-bold text-mech"><strong>{filtered.length}</strong> résultat{filtered.length > 1 ? 's' : ''}</div>
        </div>

        <div className="mt-7 rounded-3xl border border-grey bg-white p-4 shadow-xl shadow-deep/5 lg:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <label className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
              <input value={query} onChange={(event) => setParam('q', event.target.value)} placeholder={t('catalogue.searchPlaceholder')} className="w-full rounded-2xl border border-grey bg-soft py-3.5 pl-11 pr-4 text-sm text-graph outline-none transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/15" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-grey bg-soft px-4 py-2.5 lg:w-56">
              <SlidersHorizontal size={17} className="text-mech" />
              <span className="flex-1 text-[11px] font-bold uppercase tracking-[0.08em] text-mute">Trier par</span>
              <select value={sort} onChange={(event) => setParam('sort', event.target.value)} className="max-w-[112px] bg-transparent text-sm font-bold text-graph outline-none"><option value="featured">Référence</option><option value="name">Nom</option><option value="availability">Disponibilité</option></select>
            </label>
          </div>
          {activeFilters.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-grey pt-4">
              <span className="mr-1 text-xs font-bold text-mute">Filtres actifs</span>
              {activeFilters.map((filter) => <button key={filter.key} onClick={() => setParam(filter.key, '')} className="inline-flex items-center gap-1.5 rounded-full bg-mech/10 px-3 py-1.5 text-xs font-bold text-mech transition hover:bg-mech/20">{filter.label}<X size={13} /></button>)}
              <button onClick={clearFilters} className="ml-auto text-xs font-bold text-mute underline decoration-lime decoration-2 underline-offset-4 hover:text-mech">Tout effacer</button>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-[250px_1fr]">
          <aside className="h-fit rounded-3xl border border-grey bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-grey pb-4">
              <div className="flex items-center gap-2"><Filter size={17} className="text-mech" /><h3 className="font-display text-xl font-bold uppercase text-graph">Filtres</h3></div>
              {activeFilters.length > 0 && <button onClick={clearFilters} className="text-xs font-bold text-mech hover:underline">Réinitialiser</button>}
            </div>
            <div className="mt-5 space-y-5">
              <FilterSelect label="Catégorie" value={category} options={categories.map((item) => item.slug)} onChange={(value) => setParam('cat', value)} />
              <FilterSelect label="Constructeur" value={manufacturer} options={manufacturers} onChange={(value) => setParam('fab', value)} />
              <FilterSelect label="Type de boîte" value={boxType} options={boxTypes} onChange={(value) => setParam('type', value)} />
              <FilterSelect label="Disponibilité" value={availability} options={availabilityOptions} onChange={(value) => setParam('availability', value)} />
            </div>
            <div className="mt-6 rounded-2xl bg-soft p-4 text-xs leading-relaxed text-mute"><Check size={15} className="mb-2 text-mech" />Tous les résultats sont sélectionnés pour les ateliers de réparation professionnels.</div>
          </aside>

          <section>
            <div className="mb-5 flex items-center justify-between"><p className="text-sm text-mute"><strong className="text-graph">{filtered.length}</strong> produit{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}</p><span className="hidden text-xs text-mute sm:block">Filtres combinables</span></div>
            {filtered.length === 0 ? (
              <div className="grid place-items-center gap-3 rounded-3xl border-2 border-dashed border-grey bg-white py-20 text-center text-mute"><Search size={38} strokeWidth={1.5} className="text-mech" /><p className="font-semibold">{t('catalogue.empty')}</p><p className="text-sm">{t('catalogue.emptyHint')}</p><button onClick={clearFilters} className="mt-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-deep">{t('catalogue.clear')}</button></div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((product) => <ProductCard key={product.ref} p={product} onAdd={addToQuote} />)}</div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
