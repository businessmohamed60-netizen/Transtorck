import { FileText } from 'lucide-react';

export default function Devis() {
  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold lg:text-4xl">Liste de devis</h1>
          <p className="mt-2 text-white/75">Regroupez vos pièces et envoyez une demande de devis en une fois.</p>
        </div>
      </div>
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6">
        <div className="grid place-items-center gap-3 rounded-2xl border-2 border-dashed border-[#cfd9d3] py-20 text-center text-mute">
          <FileText size={40} strokeWidth={1.5} />
          <p className="font-semibold">Votre liste de devis est vide.</p>
          <p className="text-sm">Ajoutez des produits depuis le catalogue pour créer une demande.</p>
        </div>
      </div>
    </>
  );
}
