import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, manufacturers } from '@/data';
import { useLocale } from '@/context/LocaleContext';

export default function RechercheBoite() {
  const [manufacturer, setManufacturer] = useState('');
  const [code, setCode] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLocale();
  const results = useMemo(() => products.filter((product) => (!manufacturer || product.manufacturer === manufacturer) && (!code || product.boxCode.toLowerCase().includes(code.toLowerCase())) && (!vehicle || product.vehicle.toLowerCase().includes(vehicle.toLowerCase()))), [manufacturer, code, vehicle]);

  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36"><div className="mx-auto max-w-site px-4 sm:px-6"><h1 className="text-3xl font-extrabold lg:text-4xl">{t('finder.title')}</h1><p className="mt-2 text-white/75">{t('finder.description')}</p></div></div>
      <div className="mx-auto max-w-site px-4 py-10 sm:px-6"><div className="rounded-3xl border border-grey bg-white p-7 shadow-lg shadow-deep/5 lg:p-9"><form className="flex flex-wrap gap-3" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><select value={manufacturer} onChange={(event) => setManufacturer(event.target.value)} className="min-w-[200px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none"><option value="">{t('finder.allManufacturers')}</option>{manufacturers.map((item) => <option key={item} value={item}>{item}</option>)}</select><input value={code} onChange={(event) => setCode(event.target.value)} placeholder={t('finder.codePlaceholder')} className="min-w-[200px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none" /><input value={vehicle} onChange={(event) => setVehicle(event.target.value)} placeholder={t('finder.vehiclePlaceholder')} className="min-w-[200px] flex-1 rounded-full border-[1.5px] border-[#cfd9d3] bg-white px-5 py-3 text-sm focus:border-mech focus:outline-none" /><button className="inline-flex items-center gap-2 rounded-full bg-mech px-8 py-3 font-bold text-white transition hover:bg-deep"><Search size={17} /> {t('finder.search')}</button></form></div>{submitted && <div className="mt-8 animate-fade-in"><p className="mb-4 text-sm text-mute">{results.length} {results.length === 1 ? t('finder.results') : t('finder.resultsPlural')}</p>{results.length === 0 ? <div className="rounded-2xl border-2 border-dashed border-[#cfd9d3] py-14 text-center text-mute">{t('finder.empty')}</div> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{results.map((product) => <ProductCard key={product.ref} p={product} />)}</div>}</div>}</div>
    </>
  );
}
