import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, FolderTree, FileText, Images, LogOut, ArrowLeft } from 'lucide-react';
import { products, categories } from '@/data';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const logout = () => {
    sessionStorage.removeItem('transtork_admin');
    navigate('/admin/login');
  };

  const links = [
    { icon: LayoutDashboard, label: 'Tableau de bord', href: '#dashboard' },
    { icon: Package, label: 'Produits', href: '#produits' },
    { icon: FolderTree, label: 'Catégories', href: '#categories' },
    { icon: FileText, label: 'Devis', href: '#devis' },
    { icon: Images, label: 'Diaporama', href: '#slides' },
  ];

  return (
    <div className="grid min-h-screen lg:grid-cols-[250px_1fr]">
      <aside className="flex flex-row items-center gap-1 overflow-x-auto bg-deep p-3 lg:flex-col lg:items-stretch lg:p-6">
        <div className="flex items-center gap-2.5 px-2 pb-0 text-white lg:pb-5">
          <span className="h-6 w-6 shrink-0 rounded-full border-4 border-lime border-t-transparent" />
          <span className="hidden text-sm font-extrabold tracking-[0.12em] lg:block">TRANSTORK</span>
        </div>
        <small className="hidden px-3 pb-2 text-[0.65rem] font-bold tracking-[0.1em] text-white/50 lg:block">
          ADMINISTRATION
        </small>
        {links.map((l) => (
          <a key={l.label} href={l.href} className="flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
            <l.icon size={16} /> {l.label}
          </a>
        ))}
        <button onClick={logout} className="mt-auto flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
          <LogOut size={16} /> Déconnexion
        </button>
        <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white/60 transition hover:text-lime">
          <ArrowLeft size={15} /> Voir le site
        </Link>
      </aside>

      <main className="overflow-x-auto bg-soft p-5 lg:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-extrabold text-graph">Tableau de bord</h1>
          <span className="rounded-full bg-lime/20 px-4 py-1.5 text-xs font-bold text-mech">Connecté : admin</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Produits', value: products.length },
            { label: 'Catégories', value: categories.length },
            { label: 'Demandes de devis', value: 0 },
            { label: 'Diapositives', value: 2 },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-grey bg-white p-5">
              <strong className="block text-3xl font-extrabold tracking-tight text-mech">{k.value}</strong>
              <span className="text-sm text-mute">{k.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-grey bg-white">
          <div className="border-b border-grey px-5 py-4 font-bold text-graph">Derniers produits</div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-soft text-left text-xs font-semibold text-mute">
                <th className="px-5 py-3">Référence</th>
                <th className="px-5 py-3">Nom</th>
                <th className="px-5 py-3">Boîte</th>
                <th className="px-5 py-3">Disponibilité</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 6).map((p) => (
                <tr key={p.ref} className="border-t border-grey transition hover:bg-grey/40">
                  <td className="px-5 py-3 font-bold text-mech">{p.ref}</td>
                  <td className="px-5 py-3">{p.name}</td>
                  <td className="px-5 py-3">{p.boxCode}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.availability === 'En stock' ? 'bg-lime/20 text-mech' : 'bg-grey text-mute'}`}>
                      {p.availability}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 rounded-2xl border border-dashed border-[#cfd9d3] p-5 text-sm leading-relaxed text-mute">
          Ceci est la démonstration React du tableau de bord. La version PHP complète (gestion des produits,
          catégories, diaporama et devis en base de données) se trouve dans le dossier <b>transtork/</b> du projet,
          à déployer sur un hébergement compatible PHP/MySQL.
        </p>
      </main>
    </div>
  );
}
