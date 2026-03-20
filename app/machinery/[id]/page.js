import Link from 'next/link';
import { gqlFetch, GET_PRODUCT } from '@/lib/graphql';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/ProductDetailClient';

export async function generateMetadata({ params }) {
  try {
    const data = await gqlFetch(GET_PRODUCT, { id: params.id });
    const p = data.product;
    if (!p) return {};
    return {
      title: `${p.model ? p.model + ' – ' : ''}${p.name} | Unique Machine & Tool Co.`,
      description: p.description?.substring(0, 160),
    };
  } catch { return {}; }
}

export default async function ProductDetailPage({ params }) {
  let product = null;
  try {
    const data = await gqlFetch(GET_PRODUCT, { id: params.id });
    product = data.product;
  } catch {}
  if (!product) notFound();
  return (
    <div className="product-detail">
      <Link href="/machinery" className="back-link">← Back to Machinery</Link>
      <ProductDetailClient product={product} />
    </div>
  );
}
