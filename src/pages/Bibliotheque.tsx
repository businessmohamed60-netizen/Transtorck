import { BookOpen, FileText, Network, ClipboardList } from 'lucide-react';

const items = [
  { icon: FileText, title: 'Documentation technique', text: 'Fiches produits, spécifications et références OEM par famille de boîte.' },
  { icon: ClipboardList, title: 'Guides de montage', text: 'Procédures pas à pas pour la réfection des principales transmissions.' },
  { icon: Network, title: 'Schémas de composants', text: 'Vues éclatées et schémas hydrauliques pour identifier chaque pièce.' },
  { icon: BookOpen, title: 'Spécifications produits', text: 'Couples de serrage, capacités d\'huile et données de réglage.' },
];

export default function Bibliotheque() {
  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold lg:text-4xl">Bibliothèque technique</h1>
          <p className="mt-2 max-w-2xl text-white/75">
            Documentation, guides de montage, schémas de composants et spécifications pour les professionnels de la transmission.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-grey bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-deep/10">
              <it.icon className="text-mech" size={30} strokeWidth={1.8} />
              <h2 className="mt-4 font-bold text-graph">{it.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-mute">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
