import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QuoteProvider } from '@/context/QuoteContext'
import { LocaleProvider } from '@/context/LocaleContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import Catalogue from '@/pages/Catalogue'
import RechercheBoite from '@/pages/RechercheBoite'
import Bibliotheque from '@/pages/Bibliotheque'
import APropos from '@/pages/APropos'
import Contact from '@/pages/Contact'
import Devis from '@/pages/Devis'
import Produit from '@/pages/Produit'
import AdminLogin from '@/pages/AdminLogin'
import AdminDashboard from '@/pages/AdminDashboard'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <QuoteProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 pt-[68px] lg:pt-[76px]"><Routes>
              <Route path="/" element={<Home />} /><Route path="/catalogue" element={<Catalogue />} /><Route path="/recherche-boite" element={<RechercheBoite />} /><Route path="/bibliotheque" element={<Bibliotheque />} /><Route path="/a-propos" element={<APropos />} /><Route path="/contact" element={<Contact />} /><Route path="/devis" element={<Devis />} /><Route path="/produit/:ref" element={<Produit />} /><Route path="/admin" element={<AdminLogin />} /><Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes></main>
            <Footer />
          </div>
        </QuoteProvider>
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)
