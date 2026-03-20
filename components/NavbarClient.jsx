'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

export default function NavbarClient() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [results, setResults] = useState([]);
  const [ddOpen, setDdOpen] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const pathname = usePathname();
  const router = useRouter();
  const ddRef = useRef(null);

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(d => setAllProducts(d.products || [])).catch(() => {});
  }, []);

  useEffect(() => {
    function handler(e) { if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false); }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  function handleSearch(val) {
    setSearchVal(val);
    if (!val.trim()) { setResults([]); setDdOpen(false); return; }
    const q = val.toLowerCase();
    const filtered = allProducts.filter(p =>
      p.name?.toLowerCase().includes(q) || p.model?.toLowerCase().includes(q) || p.category?.toLowerCase().includes(q)
    ).slice(0, 5);
    setResults(filtered);
    setDdOpen(true);
  }

  function goToProduct(id) { setDdOpen(false); setSearchVal(''); router.push(`/machinery/${id}`); }

  const NAV = [
    { label: 'Home', href: '/' },
    { label: 'Machinery', href: '/machinery' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link href="/" className="logo">
          <div className="logo-badge">UM</div>
          <div className="logo-text">
            <div className="logo-name">UNIQUE</div>
            <div className="logo-sub">Machine &amp; Tool Co.</div>
          </div>
        </Link>

        <nav className="nav-links">
          {NAV.map(item => (
            <Link key={item.href} href={item.href} className={'nav-link' + (pathname === item.href ? ' active' : '')}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="search-wrap" ref={ddRef}>
          <div className="search-box">
            <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input className="search-input" type="text" placeholder="Search machines..." value={searchVal}
              onChange={e => handleSearch(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { setDdOpen(false); router.push(`/machinery?search=${encodeURIComponent(searchVal)}`); }}}
              autoComplete="off"
            />
          </div>
          {ddOpen && (
            <div className="search-dd">
              {results.map(p => (
                <div key={p._id} className="dd-item" onClick={() => goToProduct(p._id)}>
                  <img className="dd-img" src={p.images?.[0] || 'https://picsum.photos/id/96/600/400'} alt={p.model}/>
                  <div>
                    <div className="dd-name">{p.model} – {p.name}</div>
                    <div className="dd-cat">{p.category}</div>
                  </div>
                  <span className="dd-arrow">→</span>
                </div>
              ))}
              {results.length === 0 && <div className="dd-item" style={{color:'var(--muted)',fontSize:'13px'}}>No results for "{searchVal}"</div>}
              <div className="dd-footer" onClick={() => { setDdOpen(false); router.push(`/machinery?search=${encodeURIComponent(searchVal)}`); }}>View all results →</div>
            </div>
          )}
        </div>

        <button className="burger" onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
          <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>

      <div className={'mobile-menu' + (mobileOpen ? ' open' : '')}>
        <div className="mobile-links">
          {NAV.map(item => (
            <Link key={item.href} href={item.href}
              className={'mobile-link' + (pathname === item.href ? ' active' : '')}
              onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
