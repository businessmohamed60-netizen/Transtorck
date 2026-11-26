import { Link } from 'react-router-dom';
import { Target, Cog, Users } from 'lucide-react';

export default function APropos() {
  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold lg:text-4xl">À propos de TRANSTORK</h1>
          <p className="mt-2 max-w-2xl text-white/75">
            Spécialiste des composants de réparation pour boîtes automatiques, au service des ateliers et reconditionneurs.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Target, title: 'Notre mission', text: 'Fournir des pièces de transmission d\'une précision constante, sélectionnées pour des réparations durables et répétables.' },
            { icon: Cog, title: 'Notre expertise', text: 'Un catalogue organisé par constructeur, code de boîte et génération, couvrant les transmissions automatiques et CVT.' },
            { icon: Users, title: 'Notre réseau', text: 'Un support technique dédié aux ateliers professionnels, avec des devis rapides et une documentation complète.' },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border border-grey bg-white p-7">
              <b.icon className="text-mech" size={32} strokeWidth={1.8} />
              <h2 className="mt-4 text-lg font-extrabold text-graph">{b.title}</h2>
              <p className="mt-2 leading-relaxed text-mute">{b.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-mech to-deep p-9 text-white lg:p-12">
          <h2 className="max-w-xl text-2xl font-extrabold lg:text-3xl">Un projet, une boîte à identifier ? Notre équipe vous répond.</h2>
          <Link to="/contact" className="rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57]">
            Nous contacter
          </Link>
        </div>
      </div>
    </>
  );
}
