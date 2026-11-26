import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Locale = 'fr' | 'en' | 'ar';

type TranslationKey =
  | 'nav.home' | 'nav.catalogue' | 'nav.finder' | 'nav.library' | 'nav.about' | 'nav.contact'
  | 'nav.quote' | 'nav.quoteList' | 'nav.admin' | 'nav.language'
  | 'catalogue.title' | 'catalogue.description' | 'catalogue.allManufacturers' | 'catalogue.clear'
  | 'catalogue.results' | 'catalogue.empty' | 'catalogue.emptyHint' | 'catalogue.searchPlaceholder'
  | 'home.catalogue' | 'home.allProducts' | 'home.featured' | 'home.process' | 'home.whyUs';

const translations: Record<Locale, Record<TranslationKey, string>> = {
  fr: {
    'nav.home': 'Accueil', 'nav.catalogue': 'Catalogue', 'nav.finder': 'Recherche de boîte', 'nav.library': 'Bibliothèque', 'nav.about': 'À propos', 'nav.contact': 'Contact', 'nav.quote': 'Devis', 'nav.quoteList': 'Liste de devis', 'nav.admin': 'Espace administrateur', 'nav.language': 'Langue',
    'catalogue.title': 'Catalogue', 'catalogue.description': 'Tous les composants pour boîtes automatiques.', 'catalogue.allManufacturers': 'Tous constructeurs', 'catalogue.clear': 'Effacer les filtres', 'catalogue.results': 'résultat', 'catalogue.empty': 'Aucun produit ne correspond.', 'catalogue.emptyHint': 'Retirez un filtre ou essayez une autre référence.', 'catalogue.searchPlaceholder': 'Référence, OEM, code…',
    'home.catalogue': 'Catalogue', 'home.allProducts': 'Tous les produits', 'home.featured': 'Produits à la une', 'home.process': 'Processus', 'home.whyUs': 'Pourquoi nous',
  },
  en: {
    'nav.home': 'Home', 'nav.catalogue': 'Catalogue', 'nav.finder': 'Transmission finder', 'nav.library': 'Technical library', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.quote': 'Quote', 'nav.quoteList': 'Quote list', 'nav.admin': 'Admin space', 'nav.language': 'Language',
    'catalogue.title': 'Catalogue', 'catalogue.description': 'All the components for automatic transmissions.', 'catalogue.allManufacturers': 'All manufacturers', 'catalogue.clear': 'Clear filters', 'catalogue.results': 'result', 'catalogue.empty': 'No products match your search.', 'catalogue.emptyHint': 'Remove a filter or try another reference.', 'catalogue.searchPlaceholder': 'Reference, OEM, code…',
    'home.catalogue': 'Catalogue', 'home.allProducts': 'All products', 'home.featured': 'Featured products', 'home.process': 'Process', 'home.whyUs': 'Why us',
  },
  ar: {
    'nav.home': 'الرئيسية', 'nav.catalogue': 'الكتالوج', 'nav.finder': 'البحث عن ناقل الحركة', 'nav.library': 'المكتبة التقنية', 'nav.about': 'من نحن', 'nav.contact': 'اتصل بنا', 'nav.quote': 'طلب عرض سعر', 'nav.quoteList': 'قائمة عروض الأسعار', 'nav.admin': 'مساحة الإدارة', 'nav.language': 'اللغة',
    'catalogue.title': 'الكتالوج', 'catalogue.description': 'جميع مكونات ناقلات الحركة الأوتوماتيكية.', 'catalogue.allManufacturers': 'جميع الشركات المصنعة', 'catalogue.clear': 'مسح الفلاتر', 'catalogue.results': 'نتيجة', 'catalogue.empty': 'لا توجد منتجات مطابقة.', 'catalogue.emptyHint': 'أزل أحد الفلاتر أو جرب مرجعاً آخر.', 'catalogue.searchPlaceholder': 'المرجع أو رمز OEM…',
    'home.catalogue': 'الكتالوج', 'home.allProducts': 'جميع المنتجات', 'home.featured': 'منتجات مختارة', 'home.process': 'طريقة العمل', 'home.whyUs': 'لماذا نحن',
  },
};

const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void; t: (key: TranslationKey) => string } | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => (window.localStorage.getItem('transtork_locale') as Locale) || 'fr');

  useEffect(() => {
    window.localStorage.setItem('transtork_locale', locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t: (key: TranslationKey) => translations[locale][key] }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside LocaleProvider');
  return context;
}
