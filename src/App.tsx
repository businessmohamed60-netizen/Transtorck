import { FormEvent, useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'

type Product = {
  id: number
  code: string
  initials: string
  name: string
  category: string
  manufacturer: string
  transmission: string
  type: string
  compatible: string
  documentation: boolean
  tone: 'charcoal' | 'mint' | 'slate' | 'forest' | 'teal'
  description: string
  specifications: [string, string][]
  included: string[]
}

type Filters = {
  manufacturer: string
  transmission: string
  type: string
  category: string
  documentation: boolean
}

type Screen = { name: 'catalogue' } | { name: 'detail'; product: Product } | { name: 'admin' }

const products: Product[] = [
  { id: 1, code: 'TT-CF-U760-04', initials: 'CF', name: 'Clutch & Friction Kit — AISIN U760E', category: 'Clutch & friction kits', manufacturer: 'AISIN', transmission: 'U760E', type: 'Automatic', compatible: 'U760E', documentation: true, tone: 'charcoal', description: 'A complete friction solution engineered for smooth engagement and reliable shift quality in AISIN U760E transmissions.', specifications: [['Transmission', 'AISIN U760E'], ['Part type', 'Clutch & friction kit'], ['Kit position', 'Complete overhaul'], ['Quality standard', 'OE matching']], included: ['Friction discs', 'Steel plates', 'Sealing rings', 'Installation guide'] },
  { id: 2, code: 'TT-FG-TF60SN-06', initials: 'FG', name: 'Filter & Gasket Set — AISIN TF-60SN (09G)', category: 'Filters & gaskets', manufacturer: 'AISIN', transmission: 'TF-60SN', type: 'Automatic', compatible: 'TF-60SN', documentation: true, tone: 'mint', description: 'A precision-matched filter and gasket set designed to protect hydraulic circuits and prevent leaks during service.', specifications: [['Transmission', 'AISIN TF-60SN / 09G'], ['Part type', 'Filter & gasket set'], ['Service interval', 'Recommended with fluid change'], ['Quality standard', 'OE matching']], included: ['Transmission filter', 'Pan gasket', 'Seal kit', 'Technical data sheet'] },
  { id: 3, code: 'TT-MP-8HP45-08', initials: 'MP', name: 'Mechatronics Connector & Sleeve Kit — ZF 8HP45', category: 'Mechanical parts & accessories', manufacturer: 'ZF', transmission: '8HP45', type: 'Automatic', compatible: '8HP45', documentation: true, tone: 'slate', description: 'A dependable replacement kit for the mechatronics connector sleeve, built to restore a clean and secure transmission connection.', specifications: [['Transmission', 'ZF 8HP45'], ['Part type', 'Connector & sleeve kit'], ['Application', 'Mechatronics service'], ['Quality standard', 'OE matching']], included: ['Connector sleeve', 'Sealing adapter', 'O-rings', 'Fitting guide'] },
  { id: 4, code: 'TT-OK-6HP26-01', initials: 'OK', name: 'Overhaul Kit — ZF 6HP26', category: 'Overhaul kits', manufacturer: 'ZF', transmission: '6HP26', type: 'Automatic', compatible: '6HP26', documentation: false, tone: 'forest', description: 'A practical overhaul kit for professional rebuilds of the ZF 6HP26 automatic transmission.', specifications: [['Transmission', 'ZF 6HP26'], ['Part type', 'Overhaul kit'], ['Application', 'Full rebuild'], ['Quality standard', 'Workshop grade']], included: ['Gasket set', 'Seal rings', 'Clutch pistons', 'Assembly components'] },
  { id: 5, code: 'TT-PS-JF011E-05', initials: 'PS', name: 'Pulley & Steel Set — JF011E CVT', category: 'Powertrain solutions', manufacturer: 'Jatco', transmission: 'JF011E', type: 'CVT', compatible: 'JF011E', documentation: true, tone: 'teal', description: 'A balanced pulley and steel set that helps restore efficient power transfer in Jatco JF011E CVT units.', specifications: [['Transmission', 'Jatco JF011E'], ['Part type', 'Pulley & steel set'], ['Application', 'CVT service'], ['Quality standard', 'OE matching']], included: ['Primary pulley', 'Secondary pulley', 'Steel belt', 'Measurement guide'] },
  { id: 6, code: 'TT-SOL-AL4-03', initials: 'SL', name: 'Solenoid Pack — PSA AL4 / DP0', category: 'Solenoids', manufacturer: 'PSA', transmission: 'AL4', type: 'Automatic', compatible: 'AL4 / DP0', documentation: true, tone: 'mint', description: 'A ready-to-install solenoid pack for consistent hydraulic control and improved shift response.', specifications: [['Transmission', 'PSA AL4 / Renault DP0'], ['Part type', 'Solenoid pack'], ['Application', 'Hydraulic control'], ['Quality standard', 'OE matching']], included: ['Pressure solenoids', 'Flow solenoids', 'O-rings', 'Technical data sheet'] },
  { id: 7, code: 'TT-TP-7229-12', initials: 'TP', name: 'Transmission Pump — Mercedes 722.9', category: 'Mechanical parts & accessories', manufacturer: 'Mercedes', transmission: '722.9', type: 'Automatic', compatible: '722.9', documentation: false, tone: 'charcoal', description: 'A robust replacement transmission pump for Mercedes 722.9 applications requiring stable hydraulic pressure.', specifications: [['Transmission', 'Mercedes 722.9'], ['Part type', 'Transmission pump'], ['Application', 'Hydraulic system'], ['Quality standard', 'Workshop grade']], included: ['Pump assembly', 'Drive gear', 'Gasket', 'Mounting hardware'] },
  { id: 8, code: 'TT-CV-JF016E-07', initials: 'CV', name: 'CVT Chain & Pulley Service Set — JF016E', category: 'Powertrain solutions', manufacturer: 'Jatco', transmission: 'JF016E', type: 'CVT', compatible: 'JF016E', documentation: true, tone: 'forest', description: 'A complete service set for precise maintenance of Jatco JF016E CVT powertrain components.', specifications: [['Transmission', 'Jatco JF016E'], ['Part type', 'Chain & pulley set'], ['Application', 'CVT overhaul'], ['Quality standard', 'OE matching']], included: ['CVT chain', 'Pulley set', 'Sealing kit', 'Installation guide'] },
]

const initialFilters: Filters = { manufacturer: 'All', transmission: 'All', type: 'All', category: 'All', documentation: false }

function Logo() {
  return <a className="logo" href="#top" aria-label="Transtork home"><span className="logo-mark"><span /></span><span className="logo-copy"><span className="logo-word">TRANSTORK</span><span className="logo-tagline">AUTOMATIC TRANSMISSION PARTS</span></span></a>
}

function ProductVisual({ product }: { product: Product }) {
  return <div className={`product-visual ${product.tone}`} aria-hidden="true"><div className="visual-lines" /><div className="visual-badge"><strong>{product.initials}</strong><small>{product.code}</small></div></div>
}

function App() {
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('Reference A–Z')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [quoteItems, setQuoteItems] = useState<number[]>([])
  const [notice, setNotice] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [screen, setScreen] = useState<Screen>({ name: 'catalogue' })

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash
      if (hash === '#admin') {
        setScreen({ name: 'admin' })
        return
      }
      const productId = Number(hash.replace('#product-', ''))
      const product = products.find((item) => item.id === productId)
      setScreen(product ? { name: 'detail', product } : { name: 'catalogue' })
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const searchable = `${product.name} ${product.code} ${product.compatible} ${product.manufacturer}`.toLowerCase()
      return (!query || searchable.includes(query)) && (filters.manufacturer === 'All' || product.manufacturer === filters.manufacturer) && (filters.transmission === 'All' || product.transmission === filters.transmission) && (filters.type === 'All' || product.type === filters.type) && (filters.category === 'All' || product.category === filters.category) && (!filters.documentation || product.documentation)
    })
    return [...filtered].sort((a, b) => sort === 'Reference Z–A' ? b.code.localeCompare(a.code) : sort === 'Name A–Z' ? a.name.localeCompare(b.name) : a.code.localeCompare(b.code))
  }, [filters, search, sort])

  const updateFilter = (key: keyof Omit<Filters, 'documentation'>, value: string) => setFilters((current) => ({ ...current, [key]: value }))
  const addToQuote = (id: number) => {
    setQuoteItems((current) => current.includes(id) ? current : [...current, id])
    setNotice('Added to your quote')
    window.setTimeout(() => setNotice(''), 2200)
  }
  const clearFilters = () => { setFilters(initialFilters); setSearch('') }
  const openProduct = (product: Product) => { window.location.hash = `product-${product.id}` }

  if (screen.name === 'detail') return <><Header quoteItems={quoteItems} setNotice={setNotice} /><ProductDetail product={screen.product} onBack={() => { window.location.hash = 'catalogue' }} onAdd={() => addToQuote(screen.product.id)} isAdded={quoteItems.includes(screen.product.id)} /><Footer /><Notice message={notice} /></>
  if (screen.name === 'admin') return <><Header quoteItems={quoteItems} setNotice={setNotice} /><AdminArea /><Footer /><Notice message={notice} /></>

  return <div className="app-shell" id="top"><Header quoteItems={quoteItems} setNotice={setNotice} /><main className="page-content" id="catalogue"><div className="breadcrumb"><span>Home</span><i>/</i><strong>Catalogue</strong></div><section className="catalogue-heading"><div><p className="eyebrow">TRANSMISSION PARTS / 2024 COLLECTION</p><h1>Catalogue<span>.</span></h1><p className="intro">Find the right part for every transmission.</p></div><div className="heading-note"><span className="note-dot" /><span>Verified parts<br /><b>Ready to ship</b></span></div></section><div className="catalogue-toolbar"><label className="catalogue-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a reference, OEM code, transmission..." aria-label="Search catalogue" />{search && <button onClick={() => setSearch('')} aria-label="Clear search">×</button>}</label><div className="toolbar-right"><label className="sort-select"><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option>Reference A–Z</option><option>Reference Z–A</option><option>Name A–Z</option></select><span>⌄</span></label><div className="view-toggle" aria-label="Choose catalogue view"><button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}>▦ <span>Grid</span></button><button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>☷ <span>List</span></button></div></div></div><div className="catalogue-meta"><span><strong>{filteredProducts.length}</strong> products</span><span className="results-detail">Showing carefully selected professional parts <b>·</b> Updated weekly</span></div><div className="catalogue-layout"><aside className={`filters-panel ${mobileFiltersOpen ? 'open' : ''}`}><div className="filters-heading"><div><span className="filters-kicker">REFINE RESULTS</span><h2>Filters</h2></div><button className="close-filters" onClick={() => setMobileFiltersOpen(false)}>×</button></div><FilterSelect label="Transmission manufacturer" value={filters.manufacturer} options={['All', 'AISIN', 'ZF', 'Jatco', 'PSA', 'Mercedes']} onChange={(value) => updateFilter('manufacturer', value)} /><FilterSelect label="Transmission" value={filters.transmission} options={['All', 'U760E', 'TF-60SN', '8HP45', '6HP26', 'JF011E', 'AL4', '722.9', 'JF016E']} onChange={(value) => updateFilter('transmission', value)} /><FilterSelect label="Vehicle manufacturer" value="All" options={['All', 'Toyota', 'Volkswagen', 'BMW', 'Nissan', 'Peugeot', 'Mercedes']} onChange={() => undefined} /><FilterSelect label="Transmission type" value={filters.type} options={['All', 'Automatic', 'CVT']} onChange={(value) => updateFilter('type', value)} /><FilterSelect label="Product category" value={filters.category} options={['All', 'Clutch & friction kits', 'Filters & gaskets', 'Mechanical parts & accessories', 'Overhaul kits', 'Powertrain solutions', 'Solenoids']} onChange={(value) => updateFilter('category', value)} /><label className="checkbox-row"><input type="checkbox" checked={filters.documentation} onChange={(event) => setFilters((current) => ({ ...current, documentation: event.target.checked }))} /><span className="checkmark" />With documentation</label><button className="clear-button" onClick={clearFilters}>Clear all filters <span>↗</span></button><div className="filter-footnote"><span>?</span> Need help finding a part?<a href="#contact"> Contact our experts</a></div></aside><section className={`product-grid ${view === 'list' ? 'list-view' : ''}`} aria-live="polite">{filteredProducts.length > 0 ? filteredProducts.map((product) => <ProductCard key={product.id} product={product} isAdded={quoteItems.includes(product.id)} onAdd={() => addToQuote(product.id)} onDetails={() => openProduct(product)} />) : <div className="empty-state"><span>⌕</span><h2>No parts found</h2><p>Try a different reference or clear your filters.</p><button onClick={clearFilters}>Clear filters</button></div>}</section></div></main><Footer /><Notice message={notice} /></div>
}

function Header({ quoteItems, setNotice }: { quoteItems: number[]; setNotice: (value: string) => void }) {
  return <header className="site-header"><div className="header-inner"><Logo /><nav className="main-nav" aria-label="Main navigation"><a href="#top">Home</a><a className="active" href="#catalogue">Catalogue</a><a href="#finder">Finder</a><a href="#library">Technical library</a><a href="#about">About</a><a href="#contact">Contact</a></nav><div className="header-actions"><div className="language-switcher" aria-label="Language selector"><button className="selected">EN</button><button>FR</button><button>AR</button></div><button className="quote-link" onClick={() => setNotice(`${quoteItems.length} item${quoteItems.length === 1 ? '' : 's'} in your quote`)}>Quote <span>{quoteItems.length}</span></button></div></div></header>
}

function ProductCard({ product, isAdded, onAdd, onDetails }: { product: Product; isAdded: boolean; onAdd: () => void; onDetails: () => void }) {
  return <article className="product-card"><ProductVisual product={product} /><div className="product-info"><div className="product-topline"><span className="category-label">{product.category}</span><span className="product-code">{product.code}</span></div><h2>{product.name}</h2><p className="compatible">Compatible transmissions: <strong>{product.compatible}</strong></p>{product.documentation && <span className="data-tag">Technical data available</span>}<div className="card-actions"><button className="details-button" onClick={onDetails}>View details <span>↗</span></button><button className={`add-button ${isAdded ? 'added' : ''}`} onClick={onAdd}>{isAdded ? 'Added to quote' : 'Add to quote'} <span>{isAdded ? '✓' : '+'}</span></button></div></div></article>
}

function ProductDetail({ product, onBack, onAdd, isAdded }: { product: Product; onBack: () => void; onAdd: () => void; isAdded: boolean }) {
  return <main className="detail-page"><div className="breadcrumb"><button onClick={onBack}>Catalogue</button><i>/</i><strong>Product detail</strong></div><button className="back-link" onClick={onBack}>← Back to catalogue</button><div className="detail-hero"><div className="detail-visual"><ProductVisual product={product} /><span className="detail-stamp">TRANSTORK<br /><b>VERIFIED PART</b></span></div><div className="detail-copy"><span className="category-label">{product.category}</span><span className="detail-code">{product.code}</span><h1>{product.name}</h1><p className="detail-description">{product.description}</p><div className="detail-summary"><div><span>Manufacturer</span><strong>{product.manufacturer}</strong></div><div><span>Transmission</span><strong>{product.compatible}</strong></div><div><span>Availability</span><strong className="available"><i /> Ready to ship</strong></div></div><button className={`detail-quote-button ${isAdded ? 'added' : ''}`} onClick={onAdd}>{isAdded ? 'Added to quote' : 'Add to my quote'} <span>{isAdded ? '✓' : '↗'}</span></button><p className="detail-help">Need help confirming compatibility? <a href="#contact">Talk to a parts expert</a></p></div></div><div className="detail-sections"><section className="detail-panel"><span className="eyebrow">PRODUCT INFORMATION</span><h2>Built for confident repairs.</h2><p>Every Transtork part is selected for professional transmission service, with clear compatibility information and reliable workshop support.</p><div className="spec-grid">{product.specifications.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section><section className="detail-panel included-panel"><span className="eyebrow">IN THE BOX</span><h2>What you receive.</h2><ul>{product.included.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul><button className="outline-wide">Download technical data <span>↓</span></button></section></div></main>
}

function AdminArea() {
  const [session, setSession] = useState<Session | null>(null)
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false) })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession))
    return () => listener.subscription.unsubscribe()
  }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    if (!supabase) { setMessage('Administrator access is not connected yet.'); return }
    const result = mode === 'sign-in' ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password })
    if (result.error) setMessage('Unable to connect with these details. Please check your email and password.')
    else if (mode === 'sign-up') setMessage('Your account is ready. You can now sign in.')
  }

  if (loading) return <main className="admin-page"><div className="admin-loading">Loading secure access…</div></main>
  if (session) return <main className="admin-page"><div className="admin-topline"><div><span className="eyebrow">TRANSTORK WORKSPACE</span><h1>Admin dashboard<span>.</span></h1><p>Welcome back. Manage your catalogue from one clear workspace.</p></div><button className="sign-out" onClick={() => supabase?.auth.signOut()}>Sign out</button></div><div className="admin-stats"><div><span>CATALOGUE PARTS</span><strong>08</strong><small>Active references</small></div><div><span>QUOTE REQUESTS</span><strong>12</strong><small>Needs attention</small></div><div><span>DOCUMENTATION</span><strong>75%</strong><small>Parts with technical data</small></div></div><div className="admin-content"><section><span className="eyebrow">QUICK ACTIONS</span><h2>Keep your catalogue moving.</h2><div className="admin-actions"><a href="#catalogue"><span>01</span><strong>Browse catalogue</strong><small>Review live product references</small>↗</a><a href="#catalogue"><span>02</span><strong>Review quote requests</strong><small>Follow up with professional workshops</small>↗</a></div></section><div className="admin-account"><span className="eyebrow">SIGNED IN AS</span><strong>{session.user.email}</strong><p>Your workspace session is active.</p></div></div></main>

  return <main className="admin-page"><div className="admin-login"><div className="admin-login-intro"><span className="eyebrow">PRIVATE WORKSPACE</span><h1>Admin access<span>.</span></h1><p>Sign in to manage product references, technical documents and professional quote requests.</p><div className="login-promise"><span>✓</span><div><strong>Secure workspace</strong><small>Your catalogue tools are protected behind your account.</small></div></div></div><form className="admin-form" onSubmit={submit}><div className="form-heading"><span className="eyebrow">{mode === 'sign-in' ? 'WELCOME BACK' : 'CREATE ACCESS'}</span><h2>{mode === 'sign-in' ? 'Sign in' : 'Create an account'}</h2></div><label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@yourcompany.com" required /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" minLength={6} required /></label>{message && <p className="form-message">{message}</p>}<button className="login-button" type="submit">{mode === 'sign-in' ? 'Enter dashboard' : 'Create account'} <span>↗</span></button><button className="switch-auth" type="button" onClick={() => { setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in'); setMessage('') }}>{mode === 'sign-in' ? 'Need an account? Create one' : 'Already have an account? Sign in'}</button></form></div></main>
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return <label className="filter-field"><span>{label}</span><div className="select-wrap"><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select><b>⌄</b></div></label>
}

function Footer() {
  return <footer className="site-footer"><Logo /><span>Precision parts. Confident repairs.</span><span>© 2024 Transtork</span></footer>
}

function Notice({ message }: { message: string }) {
  return message ? <div className="toast"><span>✓</span>{message}</div> : null
}

export default App
