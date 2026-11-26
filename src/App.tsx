import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Catalogue from '@/pages/Catalogue';
import Produit from '@/pages/Produit';
import RechercheBoite from '@/pages/RechercheBoite';
import Bibliotheque from '@/pages/Bibliotheque';
import APropos from '@/pages/APropos';
import Contact from '@/pages/Contact';
import Devis from '@/pages/Devis';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';
import { QuoteProvider } from '@/context/QuoteContext';

function AdminGuard({ children }: { children: React.ReactElement }) {
  if (!sessionStorage.getItem('transtork_admin')) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-soft">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <QuoteProvider>
        <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
        <Route
          path="*"
          element={
            <SiteLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/produit/:ref" element={<Produit />} />
                <Route path="/recherche-boite" element={<RechercheBoite />} />
                <Route path="/bibliotheque" element={<Bibliotheque />} />
                <Route path="/a-propos" element={<APropos />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/devis" element={<Devis />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </SiteLayout>
          }
        />
        </Routes>
      </QuoteProvider>
    </HashRouter>
  );
}
