const GRAPHQL_URL = process.env.GRAPHQL_URL || 'http://localhost:4001/graphql';

export async function gqlFetch(query, variables = {}) {
  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    cache: 'no-store',
  });
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

export const GET_PRODUCTS = `
  query GetProducts {
    products {
      _id: id
      name
      model
      category
      description
      images
      inStock
      flashSale
      order
    }
  }
`;

export const GET_PRODUCT = `
  query GetProduct($id: ID!) {
    product(id: $id) {
      _id: id
      name
      model
      category
      description
      images
      inStock
      flashSale
      specs {
        key
        value
      }
    }
  }
`;

export const CREATE_INQUIRY = `
  mutation CreateInquiry($input: InquiryInput!) {
    createInquiry(input: $input) {
      id
    }
  }
`;
