import { Link } from 'react-router-dom';
import type { Product } from '@/data';

export default function ProductCard({ p, onAdd }: { p: Product; onAdd?: (p: Product) => void }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-grey bg-white transition-all duration-300 hover:-translate-y-1 hover:border-mech/30 hover:shadow-xl hover:shadow-deep/10">
      <Link to={`/produit/${encodeURIComponent(p.ref)}`} className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-grey to-soft" aria-label={`Voir le détail de ${p.name}`}>
        <svg viewBox="0 0 120 120" className="w-[55%] fill-none stroke-mech transition-transform duration-500 group-hover:rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r="30" strokeWidth="10" strokeDasharray="8" opacity=".3" />
          <circle cx="60" cy="60" r="20" strokeWidth="4" />
        </svg>
      </Link>
      <div className="p-5">
        <span className="text-xs font-extrabold tracking-[0.08em] text-mech">{p.ref}</span>
        <Link to={`/produit/${encodeURIComponent(p.ref)}`} className="mt-1.5 block font-bold leading-snug text-graph transition hover:text-mech">{p.name}</Link>
        <p className="mt-1 text-sm text-mute">{p.manufacturer} &middot; {p.boxCode}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-grey px-2.5 py-0.5 text-xs text-mute">{p.boxType}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.availability === 'En stock' ? 'bg-lime/20 text-mech' : 'bg-grey text-mute'}`}>
            {p.availability}
          </span>
        </div>
        {onAdd && (
          <button
            onClick={() => onAdd(p)}
            className="mt-4 w-full rounded-full border-[1.5px] border-mech py-2.5 text-sm font-bold text-mech transition hover:bg-mech hover:text-white"
          >
            Ajouter au devis
          </button>
        )}
      </div>
    </article>
  );
}
