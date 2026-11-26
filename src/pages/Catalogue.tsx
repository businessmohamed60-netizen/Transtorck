import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories, manufacturers } from '@/data';
import { useQuote } from '@/context/QuoteContext';
import { localizeCategory, useLocale } from '@/context/LocaleContext';

const boxTypes = ['AT4', 'AT5', 'AT6', 'AT8', 'CVT'];
const availabilityOptions = ['En stock', 'Sur demande'];

type FilterSelectProps = {
  label: string;
  value: string;
  options: string[];
  optionLabels?: Record<string, string>;
  allLabel: string;
  onChange: (value: string) => void;
};

function FilterSelect({ label, value, options, optionLabels, allLabel, onChange }: FilterSelectProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-mute">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-xl border border-grey bg-soft px-3.5 py-3 text-sm font-semibold text-graph outline-none transition focus:border-mech focus:ring-2 focus:ring-mech/15">
        <option value="">{allLabel}</option>
        {options.map((option) => <option key={option} value={option}>{optionLabels?.[option] ?? option}</option>)}
      </select>
    </label>
  );
}

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const { locale, t } = useLocale();
  const { add: addToQuote } = useQuote();
  const query = params.get('q') ?? '';
  const category = params.get('cat') ?? '';
  const manufacturer = params.get('fab') ?? '';
  const boxType = params.get('type') ?? '';
  const availability = params.get('availability') ?? '';
  const sort = params.get('sort') ?? 'featured';
  const categoryLabels = Object.fromEntries(categories.map((item) => [item.slug, localizeCategory(item, locale).name]));
  const availabilityLabels = { 'En stock': t('catalogue.inStock'), 'Sur demande': t('catalogue.onRequest') };

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const clearFilters = () => setParams(new URLSearchParams(), { replace: true });
  const activeFilters = [
    query && { key: 'q', label: `${t('catalogue.searchLabel')} : ${query}` },
    category && { key: 'cat', label: categoryLabels[category] ?? category },
    manufacturer && { key: 'fab', label: manufacturer },
    boxType && { key: 'type', label: boxType },
    availability && { key: 'availability', label: availabilityLabels[availability as keyof typeof availabilityLabels] ?? availability },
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
  const displayCategory = activeCategory ? localizeCategory(activeCategory, locale) : undefined;

  return (
    <>
      <section className="relative isolate min-h-[360px] overflow-hidden bg-deep pb-16 pt-28 text-white lg:min-h-[430px] lg:pb-20 lg:pt-32">
        <img src="/TRANSTORK_Engineering_Catalog_Workspace_(1).png" alt={t('catalogue.findReference')} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
        <div className="absolute inset-0 bg-mech/15" />
        <div className="absolute inset-0 bg-deep/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/55 to-deep/10" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-lime/70" />
        <div className="relative mx-auto flex min-h-[260px] max-w-site items-center px-4 sm:px-6 lg:min-h-[300px]">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime">{t('catalogue.brand')}</span>
            <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-tight lg:text-6xl">{displayCategory?.name ?? t('catalogue.title')}</h1>
            <p className="mt-4 max-w-xl text-white/80">{displayCategory?.description ?? t('catalogue.description')}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('catalogue.advancedSearch')}</p>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase text-graph lg:text-3xl">{t('catalogue.findReference')}</h2>
          </div>
          <div className="rounded-full bg-lime/15 px-4 py-2 text-sm font-bold text-mech"><strong>{filtered.length}</strong> {filtered.length === 1 ? t('catalogue.results') : t('catalogue.resultsPlural')}</div>
        </div>

        <div className="mt-7 rounded-3xl border border-grey bg-white p-4 shadow-xl shadow-deep/5 lg:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <label className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
              <input value={query} onChange={(event) => setParam('q', event.target.value)} placeholder={t('catalogue.searchPlaceholder')} className="w-full rounded-2xl border border-grey bg-soft py-3.5 pl-11 pr-4 text-sm text-graph outline-none transition placeholder:text-mute/70 focus:border-mech focus:ring-2 focus:ring-mech/15" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-grey bg-soft px-4 py-2.5 lg:w-56">
              <SlidersHorizontal size={17} className="text-mech" />
              <span className="flex-1 text-[11px] font-bold uppercase tracking-[0.08em] text-mute">{t('catalogue.sortBy')}</span>
              <select value={sort} onChange={(event) => setParam('sort', event.target.value)} className="max-w-[112px] bg-transparent text-sm font-bold text-graph outline-none"><option value="featured">{t('catalogue.reference')}</option><option value="name">{t('catalogue.name')}</option><option value="availability">{t('catalogue.availability')}</option></select>
            </label>
          </div>
          {activeFilters.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-grey pt-4">
              <span className="mr-1 text-xs font-bold text-mute">{t('catalogue.activeFilters')}</span>
              {activeFilters.map((filter) => <button key={filter.key} onClick={() => setParam(filter.key, '')} className="inline-flex items-center gap-1.5 rounded-full bg-mech/10 px-3 py-1.5 text-xs font-bold text-mech transition hover:bg-mech/20">{filter.label}<X size={13} /></button>)}
              <button onClick={clearFilters} className="ml-auto text-xs font-bold text-mute underline decoration-lime decoration-2 underline-offset-4 hover:text-mech">{t('catalogue.clearAll')}</button>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-[250px_1fr]">
          <aside className="h-fit rounded-3xl border border-grey bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-grey pb-4">
              <div className="flex items-center gap-2"><Filter size={17} className="text-mech" /><h3 className="font-display text-xl font-bold uppercase text-graph">{t('catalogue.filters')}</h3></div>
              {activeFilters.length > 0 && <button onClick={clearFilters} className="text-xs font-bold text-mech hover:underline">{t('catalogue.reset')}</button>}
            </div>
            <div className="mt-5 space-y-5">
              <FilterSelect label={t('catalogue.category')} allLabel={t('catalogue.all')} value={category} options={categories.map((item) => item.slug)} optionLabels={categoryLabels} onChange={(value) => setParam('cat', value)} />
              <FilterSelect label={t('catalogue.manufacturer')} allLabel={t('catalogue.allManufacturers')} value={manufacturer} options={manufacturers} onChange={(value) => setParam('fab', value)} />
              <FilterSelect label={t('catalogue.boxType')} allLabel={t('catalogue.all')} value={boxType} options={boxTypes} onChange={(value) => setParam('type', value)} />
              <FilterSelect label={t('catalogue.availability')} allLabel={t('catalogue.all')} value={availability} options={availabilityOptions} optionLabels={availabilityLabels} onChange={(value) => setParam('availability', value)} />
            </div>
            <div className="mt-6 rounded-2xl bg-soft p-4 text-xs leading-relaxed text-mute"><Check size={15} className="mb-2 text-mech" />{t('catalogue.professionalNotice')}</div>
          </aside>

          <section>
            <div className="mb-5 flex items-center justify-between"><p className="text-sm text-mute"><strong className="text-graph">{filtered.length}</strong> {filtered.length === 1 ? `${t('catalogue.product')} ${t('catalogue.found')}` : `${t('catalogue.products')} ${t('catalogue.foundPlural')}`}</p><span className="hidden text-xs text-mute sm:block">{t('catalogue.combinable')}</span></div>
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
