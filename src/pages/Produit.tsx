import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, FileText, Headphones, PackageCheck, ShieldCheck } from 'lucide-react';
import { categories, productDetails, products } from '@/data';
import { useQuote } from '@/context/QuoteContext';

export default function Produit() {
  const { ref } = useParams<{ ref: string }>();
  const product = products.find((item) => item.ref === ref);

  if (!product) {
    return (
      <section className="mx-auto max-w-site px-4 pb-20 pt-32 text-center sm:px-6 lg:pt-40">
        <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-mech">Référence introuvable</p>
        <h1 className="mt-3 text-3xl font-extrabold text-deep">Cette pièce n’est plus disponible.</h1>
        <Link to="/catalogue" className="mt-7 inline-flex items-center gap-2 rounded-full bg-mech px-6 py-3 text-sm font-bold text-white transition hover:bg-deep">
          <ArrowLeft size={16} /> Retour au catalogue
        </Link>
      </section>
    );
  }

  const details = productDetails[product.ref];
  const { add, has } = useQuote();
  const inQuote = has(product.ref);
  const category = categories.find((item) => item.slug === product.category);
  const specifications = [
    ['Catégorie', category?.name ?? 'Pièces de transmission'],
    ['Constructeur', product.manufacturer],
    ['Type de boîte', product.boxType],
    ['Application', product.vehicle],
    ['Références OEM', details?.oemReferences ?? product.boxCode],
    ['Disponibilité', product.availability],
  ];

  return (
    <div className="bg-soft pb-20 pt-28 lg:pt-36">
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <Link to="/catalogue" className="inline-flex items-center gap-2 text-sm font-bold text-mech transition hover:text-deep">
          <ArrowLeft size={16} /> Retour au catalogue
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.03fr_0.97fr] lg:items-start lg:gap-10">
          <div className="animate-fade-up">
            <div className="relative grid aspect-[1.22] place-items-center overflow-hidden rounded-[1.4rem] bg-[#65756d] shadow-xl shadow-deep/10">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(#b9c5bf 1px, transparent 1px), linear-gradient(90deg, #b9c5bf 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
              <div className="relative grid h-36 w-36 place-items-center rounded-full border-[10px] border-white/20 text-center text-white">
                <div>
                  <span className="block text-3xl font-extrabold tracking-tight">TK</span>
                  <span className="block text-[9px] font-bold tracking-[0.15em] text-white/65">{product.ref}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-mute">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={15} className="text-mech" /> Contrôle qualité</span>
              <span className="inline-flex items-center gap-1.5"><PackageCheck size={15} className="text-mech" /> Expédition sécurisée</span>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:120ms]">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md bg-[#dfeee7] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-mech">{category?.name ?? 'Pièces de transmission'}</span>
              <span className="rounded-md bg-lime/20 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-deep">{product.availability}</span>
            </div>
            <p className="mt-5 text-sm font-bold tracking-[0.13em] text-mute">Réf. {product.ref}</p>
            <h1 className="mt-2 max-w-2xl text-3xl font-extrabold uppercase leading-[1.08] tracking-[-0.03em] text-deep sm:text-4xl">{product.name}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-mute">{product.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/devis" onClick={() => add(product)} className="inline-flex items-center gap-2 rounded-lg bg-mech px-5 py-3 text-sm font-extrabold text-white transition hover:bg-deep hover:shadow-lg hover:shadow-mech/20">
                <FileText size={17} /> {inQuote ? 'Déjà dans le devis' : 'Ajouter au devis'}
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg border border-grey bg-white px-5 py-3 text-sm font-bold text-graph transition hover:border-mech hover:text-mech">
                <Headphones size={17} /> Support technique
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-11 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-grey bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-lg font-extrabold uppercase tracking-[-0.01em] text-deep">Caractéristiques techniques</h2>
            <div className="mt-5 overflow-hidden rounded-lg">
              {specifications.map(([label, value], index) => (
                <div key={label} className={`grid gap-2 px-3 py-3 text-sm sm:grid-cols-[minmax(140px,0.8fr)_1.2fr] sm:gap-5 ${index % 2 === 0 ? 'bg-[#f3f6f4]' : 'bg-white'}`}>
                  <span className="font-extrabold text-mute">{label}</span>
                  <span className="font-medium text-graph">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-grey bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-lg font-extrabold uppercase tracking-[-0.01em] text-deep">Contenu et compatibilité</h2>
            <p className="mt-5 text-sm font-bold text-mute">Le kit comprend</p>
            <ul className="mt-3 grid gap-3 text-sm text-graph">
              {(details?.kitContents ?? [details?.includes ?? product.description]).map((item) => (
                <li key={item} className="flex items-start gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-lime" strokeWidth={3} />{item}</li>
              ))}
            </ul>
            <div className="mt-6 border-t border-grey pt-5">
              <p className="text-sm font-bold text-mute">Boîtes compatibles</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(details?.compatibleTransmissions ?? [product.boxCode]).map((transmission) => (
                  <Link key={transmission} to={`/recherche-boite?q=${encodeURIComponent(transmission)}`} className="inline-flex items-center gap-1 rounded-full bg-[#e8f1ec] px-3 py-1.5 text-xs font-extrabold text-mech transition hover:bg-mech hover:text-white">
                    {product.manufacturer} {transmission} <ArrowUpRight size={12} />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-deep px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-lg font-extrabold">Besoin d’une confirmation avant commande ?</p>
            <p className="mt-1 text-sm text-white/65">Notre équipe peut vérifier la compatibilité avec votre véhicule.</p>
          </div>
          <Link to={`/contact?ref=${encodeURIComponent(product.ref)}`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-lime px-5 py-3 text-sm font-extrabold text-deep transition hover:bg-white">
            Contacter un technicien <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
