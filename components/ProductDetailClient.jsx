'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function ProductDetailClient({ product }) {
  const [activeImg, setActiveImg] = useState(0);
  const images = product.images?.length ? product.images : ['https://picsum.photos/id/96/600/400'];
  const specs = Array.isArray(product.specs) ? product.specs : [];

  return (
    <div className="detail-grid">
      <div>
        <img className="detail-main-img" src={images[activeImg]} alt={product.model || product.name}/>
        {images.length > 1 && (
          <div className="detail-thumbs">
            {images.map((img, i) => (
              <img key={i} className={'detail-thumb' + (activeImg === i ? ' active' : '')}
                src={img} alt={`view ${i+1}`} onClick={() => setActiveImg(i)}/>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="detail-cat">{product.category}</div>
        <h1 className="detail-name">
          {product.model && <span style={{color:'var(--gold)'}}>{product.model}</span>}
          {product.model && <span style={{color:'var(--muted)',fontWeight:400}}> – </span>}
          {product.name}
        </h1>
        <div className="detail-badges">
          {product.flashSale && <span className="badge badge-flash">⚡ Flash Sale</span>}
          <span className={`badge ${product.inStock ? 'badge-green' : 'badge-red'}`}>
            {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
          <span className="badge badge-gold">🇺🇸 Made in USA</span>
        </div>
        <p className="detail-desc">{product.description}</p>
        {specs.length > 0 && (
          <div className="specs-card">
            <div className="specs-title">Specifications</div>
            {specs.map(({ key, value }) => (
              <div className="spec-row" key={key}>
                <span className="spec-key">{key}</span>
                <span className="spec-val">{value}</span>
              </div>
            ))}
          </div>
        )}
        <div className="detail-actions">
          <Link href={`/contact?machine=${encodeURIComponent(product.model || product.name)}`} className="btn btn-gold btn-full">Request a Quote →</Link>
          <Link href="/contact" className="btn btn-outline btn-full">Contact Us</Link>
          <Link href="/machinery" className="btn btn-ghost btn-full">← View All Machinery</Link>
        </div>
      </div>
    </div>
  );
}
