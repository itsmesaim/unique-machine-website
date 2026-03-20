import { gqlFetch, CREATE_INQUIRY } from '@/lib/graphql';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, machine, message, phone } = body;

    await gqlFetch(CREATE_INQUIRY, {
      input: {
        name,
        email,
        company,
        message,
        phone: phone || '',
        productModel: machine,
      }
    });

    return Response.json({ ok: true });
  } catch (e) {
    console.error('Inquiry error:', e);
    return Response.json({ ok: false, error: e.message }, { status: 500 });
  }
}
