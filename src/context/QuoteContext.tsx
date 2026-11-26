import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products, type Product } from '@/data';

const storageKey = 'transtork_quote_refs';

type QuoteContextValue = {
  items: Product[];
  count: number;
  add: (product: Product) => void;
  remove: (ref: string) => void;
  clear: () => void;
  has: (ref: string) => boolean;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [refs, setRefs] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(refs));
  }, [refs]);

  const value = useMemo<QuoteContextValue>(() => ({
    items: refs.map((ref) => products.find((product) => product.ref === ref)).filter((product): product is Product => Boolean(product)),
    count: refs.length,
    add: (product) => setRefs((current) => current.includes(product.ref) ? current : [...current, product.ref]),
    remove: (ref) => setRefs((current) => current.filter((item) => item !== ref)),
    clear: () => setRefs([]),
    has: (ref) => refs.includes(ref),
  }), [refs]);

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error('useQuote must be used inside QuoteProvider');
  return context;
}
