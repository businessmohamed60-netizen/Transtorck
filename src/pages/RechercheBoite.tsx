import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, manufacturers } from '@/data';

export default function RechercheBoite() {
  const [manufacturer, setManufacturer] = useState('');
  const [code, setCode] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const results = useMemo(
    () =>
      products.filter((p) => {
        if (manufacturer && p.manufacturer !== manufacturer) return false;
        if (code && !p.boxCode.toLowerCase().includes(code.toLowerCase())) return false;
        if (vehicle && !p.vehicle.toLowerCase().includes(vehicle.toLowerCase())) return false;
        return true;
      }),
    [manufacturer, code, vehicle]
  );

  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold lg:text-4xl">Recherche de boîte</h1>
          <p className="mt-2 text-white/75">Recherchez par constructeur de boîte, code de boîte ou véhicule.</p>
        </div>
      </div>

      <div className="mx-auto max-w-site px-4 py-10 sm:px-6">
        <div className="rounded-3xl border border-grey bg-white p-7 shadow-lg shadow-deep/5 lg:p-9">
          <form
            className="flex flex-wrap gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <select
              value={manufacturer}
              onChange={(e) => setManufacturer(e.target.value)}
              className="min-w-[200px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none"
            >
              <option value="">Constructeur de boîte – tous</option>
              {manufacturers.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Code boîte (ex : 6HP26)"
              className="min-w-[200px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none"
            />
            <input
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="Constructeur véhicule (ex : BMW)"
              className="min-w-[200px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none"
            />
            <button className="inline-flex items-center gap-2 rounded-full bg-mech px-8 py-3 font-bold text-white transition hover:bg-deep">
              <Search size={17} /> Rechercher
            </button>
          </form>
        </div>

        {submitted && (
          <div className="mt-8 animate-fade-in">
            <p className="mb-4 text-sm text-mute">{results.length} résultat{results.length > 1 ? 's' : ''}</p>
            {results.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-[#cfd9d3] py-14 text-center text-mute">
                Aucune boîte ne correspond à ces critères.
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {results.map((p) => (
                  <ProductCard key={p.ref} p={p} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
