import { Link } from 'react-router-dom';
import type { Product } from '@/data';
import { localizeProduct, useLocale } from '@/context/LocaleContext';

export default function ProductCard({ p, onAdd }: { p: Product; onAdd?: (p: Product) => void }) {
  const { locale, t } = useLocale();
  const displayProduct = localizeProduct(p, locale);
  const availabilityLabel = p.availability === 'En stock' ? t('catalogue.inStock') : t('catalogue.onRequest');

  return (
    <article className="group overflow-hidden rounded-2xl border border-grey bg-white transition-all duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-xl hover:shadow-deep/10">
      <Link to={`/produit/${encodeURIComponent(p.ref)}`} className="relative block aspect-[4/3] overflow-hidden bg-soft" aria-label={`${t('card.view')} ${displayProduct.name}`}>
        <img
          src="/TANSTORCK_Transmission_Rebuild_Kit_Display_(1).png"
          alt={`${t('card.presentation')} — ${displayProduct.name}`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-deep/80 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
          TANSTORK
        </span>
      </Link>
      <div className="p-5">
        <span className="text-xs font-extrabold tracking-[0.08em] text-mech">{p.ref}</span>
        <Link to={`/produit/${encodeURIComponent(p.ref)}`} className="mt-1.5 block font-bold leading-snug text-graph transition hover:text-mech">{displayProduct.name}</Link>
        <p className="mt-1 text-sm text-mute">{p.manufacturer} &middot; {p.boxCode}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-grey px-2.5 py-0.5 text-xs text-mute">{p.boxType}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.availability === 'En stock' ? 'bg-lime/20 text-mech' : 'bg-grey text-mute'}`}>
            {availabilityLabel}
          </span>
        </div>
        {onAdd && (
          <button
            onClick={() => onAdd(p)}
            className="mt-4 w-full rounded-full border-[1.5px] border-mech py-2.5 text-sm font-bold text-mech transition hover:bg-mech hover:text-white"
          >
            {t('card.add')}
          </button>
        )}
      </div>
    </article>
  );
}
