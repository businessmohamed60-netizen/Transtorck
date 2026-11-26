import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories, manufacturers } from '@/data';

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') ?? '';
  const q = (params.get('q') ?? '').toLowerCase();
  const manufacturer = params.get('fab') ?? '';

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        if (cat && p.category !== cat) return false;
        if (manufacturer && p.manufacturer !== manufacturer) return false;
        if (q && !`${p.ref} ${p.name} ${p.boxCode} ${p.vehicle}`.toLowerCase().includes(q)) return false;
        return true;
      }),
    [cat, q, manufacturer]
  );

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const activeCat = categories.find((c) => c.slug === cat);

  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold lg:text-4xl">{activeCat ? activeCat.name : 'Catalogue'}</h1>
          <p className="mt-2 text-white/75">
            {activeCat ? activeCat.description : 'Tous les composants pour boîtes automatiques.'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-site px-4 py-10 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <input
            defaultValue={q}
            onKeyDown={(e) => e.key === 'Enter' && setParam('q', (e.target as HTMLInputElement).value)}
            placeholder="Référence, OEM, code…"
            className="min-w-[200px] flex-1 rounded-xl border-[1.5px] border-[#cfd9d3] px-4 py-2.5 text-sm focus:border-mech focus:outline-none"
          />
          <select
            value={manufacturer}
            onChange={(e) => setParam('fab', e.target.value)}
            className="rounded-xl border-[1.5px] border-[#cfd9d3] bg-white px-4 py-2.5 text-sm focus:border-mech focus:outline-none"
          >
            <option value="">Tous constructeurs</option>
            {manufacturers.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          {(cat || q || manufacturer) && (
            <button
              onClick={() => setParams(new URLSearchParams(), { replace: true })}
              className="rounded-xl bg-grey px-4 py-2.5 text-sm font-semibold text-graph transition hover:bg-[#dbe4df]"
            >
              Effacer les filtres
            </button>
          )}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setParam('cat', cat === c.slug ? '' : c.slug)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                cat === c.slug ? 'bg-deep text-white' : 'bg-grey text-graph hover:bg-[#dbe4df]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="mb-5 text-sm text-mute">{filtered.length} résultat{filtered.length > 1 ? 's' : ''}</p>

        {filtered.length === 0 ? (
          <div className="grid place-items-center gap-3 rounded-2xl border-2 border-dashed border-[#cfd9d3] py-16 text-center text-mute">
            <SearchX size={40} strokeWidth={1.5} />
            <p className="font-semibold">Aucun produit ne correspond.</p>
            <p className="text-sm">Retirez un filtre ou essayez une autre référence.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.ref} p={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
