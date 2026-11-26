import { Link } from 'react-router-dom';
import { useLocale } from '@/context/LocaleContext';

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="mt-auto bg-deep pb-8 pt-14 text-white/75">
      <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <span className="h-7 w-7 rounded-full border-4 border-lime border-t-transparent" />
            <span className="text-lg font-extrabold tracking-[0.12em]">TRANSTORK</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Composants de réparation pour boîtes automatiques. La précision à chaque passage.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">{t('nav.catalogue')}</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><Link className="transition hover:text-lime" to="/catalogue">Kits de réparation</Link></li>
            <li><Link className="transition hover:text-lime" to="/catalogue">Embrayages</Link></li>
            <li><Link className="transition hover:text-lime" to="/catalogue">Filtres</Link></li>
            <li><Link className="transition hover:text-lime" to="/catalogue">Solénoïdes</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">{t('nav.library')}</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><Link className="transition hover:text-lime" to="/recherche-boite">Recherche de boîte</Link></li>
            <li><Link className="transition hover:text-lime" to="/bibliotheque">Bibliothèque technique</Link></li>
            <li><Link className="transition hover:text-lime" to="/devis">Liste de devis</Link></li>
            <li><Link className="transition hover:text-lime" to="/a-propos">À propos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">{t('nav.contact')}</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><a className="transition hover:text-lime" href="tel:+212600000000">+212 6 00 00 00 00</a></li>
            <li><a className="transition hover:text-lime" href="mailto:contact@transtork.com">contact@transtork.com</a></li>
            <li><Link className="transition hover:text-lime" to="/contact">Formulaire de contact</Link></li>
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/55 md:col-span-2 lg:col-span-4">
          <span>&copy; {new Date().getFullYear()} TRANSTORK</span>
          <span>LinkedIn &middot; YouTube &middot; Facebook</span>
        </div>
      </div>
    </footer>
  );
}
