import { gqlFetch, GET_PRODUCTS } from '@/lib/graphql';

export async function GET() {
  try {
    const data = await gqlFetch(GET_PRODUCTS);
    return Response.json({ products: data.products });
  } catch (e) {
    return Response.json({ products: [] });
  }
}
