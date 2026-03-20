import Link from 'next/link';

export default function ProductCard({ product }) {
  const img = product.images?.[0] || 'https://picsum.photos/id/96/600/400';
  return (
    <Link href={`/machinery/${product._id}`} style={{ textDecoration: 'none' }}>
      <div className={'product-card' + (product.flashSale ? ' flash-sale' : '')}>
        <div className="card-img-wrap">
          <img className="card-img" src={img} alt={product.model || product.name} />
          <div className="card-img-overlay" />
          {product.flashSale && <div className="card-flash-badge">⚡ Flash Sale</div>}
        </div>
        <div className="card-body">
          <div className="card-cat">{product.category}</div>
          {product.model && <div className="card-model">{product.model}</div>}
          <div className="card-name">{product.name}</div>
          <div className="card-desc">{product.description}</div>
          <div className="card-footer">
            <span className="card-link">
              View Details
              <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </span>
            <span className={`card-stock ${product.inStock ? 'in-stock' : 'out-stock'}`}>
              <span className="stock-dot"/>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
