import { useState } from 'react';
import { FileText, Mail, Phone, Send, Trash2 } from 'lucide-react';
import { useQuote } from '@/context/QuoteContext';

export default function Devis() {
  const { items, count, remove, clear } = useQuote();
  const [sent, setSent] = useState(false);

  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold lg:text-4xl">Liste de devis</h1>
          <p className="mt-2 text-white/75">Regroupez vos pièces et envoyez une demande de devis en une fois.</p>
        </div>
      </div>
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6">
        {sent ? (
          <div className="rounded-3xl border border-grey bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime/20 text-mech"><Send size={24} /></div>
            <h2 className="mt-5 text-2xl font-extrabold text-deep">Votre demande a bien été préparée.</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-mute">Notre équipe vous contactera pour confirmer la disponibilité et le délai de chaque pièce.</p>
            <button onClick={() => setSent(false)} className="mt-7 rounded-full border border-mech px-6 py-3 text-sm font-bold text-mech transition hover:bg-mech hover:text-white">Modifier la demande</button>
          </div>
        ) : items.length === 0 ? (
          <div className="grid place-items-center gap-3 rounded-2xl border-2 border-dashed border-[#cfd9d3] py-20 text-center text-mute">
            <FileText size={40} strokeWidth={1.5} />
            <p className="font-semibold">Votre liste de devis est vide.</p>
            <p className="text-sm">Ajoutez des produits depuis le catalogue pour créer une demande.</p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-start">
            <section>
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-sm font-bold text-mute">{count} référence{count > 1 ? 's' : ''} sélectionnée{count > 1 ? 's' : ''}</p>
                <button onClick={clear} className="text-sm font-bold text-mute transition hover:text-red-700">Vider la liste</button>
              </div>
              <div className="grid gap-3">
                {items.map((product) => (
                  <article key={product.ref} className="flex items-center gap-4 rounded-2xl border border-grey bg-white p-4 shadow-sm sm:p-5">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-grey text-sm font-extrabold text-mech">{product.boxCode}</div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold tracking-[0.08em] text-mech">{product.ref}</p>
                      <h2 className="mt-1 font-bold text-graph">{product.name}</h2>
                      <p className="mt-1 text-sm text-mute">{product.manufacturer} · {product.vehicle}</p>
                    </div>
                    <button onClick={() => remove(product.ref)} aria-label={`Retirer ${product.name}`} className="rounded-lg p-2 text-mute transition hover:bg-red-50 hover:text-red-700"><Trash2 size={17} /></button>
                  </article>
                ))}
              </div>
            </section>

            <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="rounded-3xl border border-grey bg-white p-6 shadow-lg shadow-deep/5 sm:p-7">
              <h2 className="text-xl font-extrabold text-deep">Vos coordonnées</h2>
              <p className="mt-1 text-sm leading-6 text-mute">Répondez à quelques informations pour recevoir votre estimation.</p>
              <div className="mt-5 grid gap-4">
                <label className="grid gap-1.5 text-sm font-bold text-graph">Nom ou société<input required className="rounded-xl border border-[#cfd9d3] px-4 py-3 font-normal focus:border-mech focus:outline-none" /></label>
                <label className="grid gap-1.5 text-sm font-bold text-graph"><span className="inline-flex items-center gap-1.5"><Mail size={14} /> Email</span><input required type="email" className="rounded-xl border border-[#cfd9d3] px-4 py-3 font-normal focus:border-mech focus:outline-none" /></label>
                <label className="grid gap-1.5 text-sm font-bold text-graph"><span className="inline-flex items-center gap-1.5"><Phone size={14} /> Téléphone</span><input required type="tel" className="rounded-xl border border-[#cfd9d3] px-4 py-3 font-normal focus:border-mech focus:outline-none" /></label>
                <label className="grid gap-1.5 text-sm font-bold text-graph">Message complémentaire<textarea rows={4} className="rounded-xl border border-[#cfd9d3] px-4 py-3 font-normal focus:border-mech focus:outline-none" placeholder="Modèle du véhicule, année, urgence…" /></label>
                <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-mech px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-deep"><Send size={16} /> Envoyer la demande</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
