'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

const CATS = [
  { value:'all', label:'All' },
  { value:'Raised Panel Machines', label:'Raised Panel' },
  { value:'Door Machines', label:'Door Machines' },
  { value:'Cope/Tenon Machines', label:'Cope/Tenon' },
  { value:'Miter Machines', label:'Miter' },
  { value:'Shape & Sand Machines', label:'Shape & Sand' },
  { value:'Stile/Rail Machines', label:'Stile/Rail' },
  { value:'Line Boring Machines', label:'Line Boring' },
  { value:'Arch Machines', label:'Arch' },
  { value:'Pocket Boring Machines', label:'Pocket Boring' },
  { value:'Assembly Tables', label:'Assembly' },
];

function MachineryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [activeCat, setActiveCat] = useState(searchParams.get('cat') || 'all');

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(d => { setProducts(d.products || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    setActiveCat(searchParams.get('cat') || 'all');
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const filtered = products.filter(p => {
    const matchCat = activeCat === 'all' || p.category === activeCat;
    const q = search.toLowerCase();
    const matchSearch = !q || p.name?.toLowerCase().includes(q) || p.model?.toLowerCase().includes(q) || p.category?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  function selectCat(cat) {
    setActiveCat(cat);
    const params = new URLSearchParams();
    if (cat !== 'all') params.set('cat', cat);
    if (search) params.set('search', search);
    router.push('/machinery' + (params.toString() ? '?' + params.toString() : ''));
  }

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="section-tag">Product Catalog</div>
          <h1 className="section-title">Our Machinery</h1>
          <p className="section-sub">Precision-built door production equipment — from CNC machining centers to specialty cope machines, all made in the USA.</p>
        </div>
      </div>
      <div className="machinery-wrap">
        <div className="filter-row">
          <div className="filter-search">
            <svg className="filter-search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input className="filter-input" type="text" placeholder="Search by model or keyword..." value={search} onChange={e => setSearch(e.target.value)} autoComplete="off"/>
          </div>
          <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
            {CATS.map(cat => (
              <button key={cat.value} className={'pill' + (activeCat === cat.value ? ' active' : '')} onClick={() => selectCat(cat.value)}>{cat.label}</button>
            ))}
          </div>
        </div>
        <div className="result-count">{loading ? 'Loading...' : `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}${activeCat !== 'all' ? ` in ${activeCat}` : ''}`}</div>
        {loading ? (
          <div className="products-grid">{[...Array(6)].map((_,i) => <div key={i} style={{height:'320px',borderRadius:'var(--radius-lg)'}} className="skeleton"/>)}</div>
        ) : filtered.length === 0 ? (
          <div style={{textAlign:'center',padding:'80px 0'}}>
            <div style={{fontSize:'48px',marginBottom:'16px'}}>🔍</div>
            <div style={{fontSize:'20px',fontWeight:'700',color:'var(--white)',marginBottom:'8px'}}>No results found</div>
            <div style={{fontSize:'14px',color:'var(--muted)',marginBottom:'24px'}}>Try a different keyword or browse all products.</div>
            <button className="btn btn-outline" onClick={() => { setSearch(''); selectCat('all'); }}>Browse All Machinery</button>
          </div>
        ) : (
          <div className="products-grid">{filtered.map(p => <ProductCard key={p._id} product={p}/>)}</div>
        )}
      </div>
    </>
  );
}

export default function MachineryPage() {
  return <Suspense><MachineryContent/></Suspense>;
}
