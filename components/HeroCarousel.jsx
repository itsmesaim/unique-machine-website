'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

export default function HeroCarousel({ products }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir] = useState(1);

  const goTo = useCallback((idx, direction = 1) => {
    if (animating || idx === active) return;
    setDir(direction); setPrev(active); setAnimating(true); setActive(idx);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 600);
  }, [active, animating]);

  useEffect(() => {
    if (products.length <= 1) return;
    const t = setInterval(() => {
      setActive(a => {
        const next = (a + 1) % products.length;
        setPrev(a); setAnimating(true); setDir(1);
        setTimeout(() => { setPrev(null); setAnimating(false); }, 600);
        return next;
      });
    }, 5000);
    return () => clearInterval(t);
  }, [products.length]);

  const product = products[active];
  const prevProduct = prev !== null ? products[prev] : null;

  return (
    <div className="hero-carousel">
      <div className="hc-bg">
        {products.map((p, i) => (
          <div key={p._id} className={`hc-bg-slide ${i === active ? 'hc-bg-active' : ''}`}
            style={{ backgroundImage: `url(${p.images?.[0] || 'https://picsum.photos/id/96/1600/900'})` }} />
        ))}
        <div className="hc-bg-overlay"/><div className="hc-bg-overlay-r"/><div className="hc-grain"/>
      </div>
      <div className="hc-orb hc-orb-1"/><div className="hc-orb hc-orb-2"/><div className="hc-orb hc-orb-3"/>

      <div className="hc-inner">
        <div className="hc-left">
          <div className="hc-eyebrow"><span className="hc-eyebrow-dot"/>Made in the USA Since 1969</div>
          <h1 className="hc-h1">Your Complete<br/><span className="hc-shimmer">Solution to Door</span><br/>Production</h1>
          <p className="hc-desc">For over 55 years, Unique Machine &amp; Tool Co. has engineered world-class woodworking machinery trusted by the finest door manufacturers worldwide.</p>
          <div className="hc-actions">
            <Link href="/machinery" className="hc-btn-primary">
              Explore Machinery
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </Link>
            <Link href="/contact" className="hc-btn-ghost">Request a Quote</Link>
          </div>
          <div className="hc-stats">
            {[['55+','Years Experience'],['500+','Machines Sold'],['100%','USA Made']].map(([n,l]) => (
              <div key={l}><div className="hc-stat-num">{n}</div><div className="hc-stat-label">{l}</div></div>
            ))}
          </div>
        </div>

        <div className="hc-right">
          <div className="hc-progress">
            {products.map((_, i) => (
              <button key={i} className={`hc-prog-dot ${i === active ? 'hc-prog-active' : ''}`}
                onClick={() => goTo(i, i > active ? 1 : -1)} aria-label={`Slide ${i+1}`}/>
            ))}
          </div>
          <div className="hc-card-stack">
            {prevProduct && (
              <div className={`hc-card hc-card-exit hc-card-exit-${dir > 0 ? 'left' : 'right'}`}>
                <CardInner product={prevProduct}/>
              </div>
            )}
            <div className={`hc-card hc-card-enter hc-card-enter-${dir > 0 ? 'right' : 'left'}`}>
              <CardInner product={product} featured/>
            </div>
          </div>
          <div className="hc-nav">
            <button className="hc-nav-btn" onClick={() => goTo((active - 1 + products.length) % products.length, -1)}>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
            </button>
            <span className="hc-nav-count"><strong>{String(active+1).padStart(2,'0')}</strong><span> / {String(products.length).padStart(2,'0')}</span></span>
            <button className="hc-nav-btn" onClick={() => goTo((active + 1) % products.length, 1)}>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardInner({ product, featured }) {
  return (
    <Link href={`/machinery/${product._id}`} className="hc-card-link">
      <div className="hc-card-img-wrap">
        <img className="hc-card-img" src={product.images?.[0] || 'https://picsum.photos/id/96/700/480'} alt={product.model}/>
        <div className="hc-card-img-fade"/>
        {product.flashSale && <div className="hc-flash-badge">⚡ Flash Sale</div>}
        {featured && <div className="hc-featured-badge">★ Featured</div>}
      </div>
      <div className="hc-card-body">
        <div className="hc-card-cat">{product.category}</div>
        <div className="hc-card-row">
          <div>
            {product.model && <div className="hc-card-model">{product.model}</div>}
            <div className="hc-card-name">{product.name}</div>
          </div>
          <span className={`hc-stock ${product.inStock ? 'hc-in-stock' : 'hc-out-stock'}`}>
            <span className="hc-stock-dot"/>{product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <p className="hc-card-desc">{product.description?.substring(0,110)}{product.description?.length > 110 ? '…' : ''}</p>
        <div className="hc-card-cta">View Details <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></div>
      </div>
    </Link>
  );
}
