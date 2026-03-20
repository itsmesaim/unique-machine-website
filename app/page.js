import Link from 'next/link';
import { gqlFetch, GET_PRODUCTS } from '@/lib/graphql';
import ProductCard from '@/components/ProductCard';
import HeroCarousel from '@/components/HeroCarousel';

async function getProducts() {
  try {
    const data = await gqlFetch(GET_PRODUCTS);
    const all = data.products || [];
    const sorted = [...all].sort((a, b) => b.flashSale - a.flashSale);
    return { hero: sorted.slice(0, 6), featured: sorted.slice(0, 4) };
  } catch {
    return { hero: DEMO, featured: DEMO.slice(0, 4) };
  }
}

export default async function Home() {
  const { hero, featured } = await getProducts();
  return (
    <>
      <section style={{ marginTop: '-68px' }}><HeroCarousel products={hero} /></section>
      <div className="cat-strip" style={{ position:'sticky', top:'68px', zIndex:50 }}>
        <div className="cat-strip-inner">
          {CATS.map(cat => (
            <Link key={cat.value} href={cat.value === 'all' ? '/machinery' : `/machinery?cat=${encodeURIComponent(cat.value)}`} className="pill">{cat.label}</Link>
          ))}
        </div>
      </div>
      <section className="featured-section">
        <div className="featured-inner">
          <div className="featured-head">
            <div><div className="section-tag">Featured Machinery</div><h2 className="section-title">Industry-Leading<br/>Machines</h2></div>
            <Link href="/machinery" className="btn btn-outline btn-sm">View All →</Link>
          </div>
          <div className="products-grid">{featured.map(p => <ProductCard key={p._id} product={p}/>)}</div>
        </div>
      </section>
      <section className="why-section">
        <div className="why-inner">
          <div className="why-head">
            <div className="section-tag">Why Choose Us</div>
            <h2 className="section-title">The Unique Advantage</h2>
            <p className="section-sub" style={{margin:'14px auto 0',textAlign:'center'}}>Decades of innovation, craftsmanship, and customer-first service set us apart.</p>
          </div>
          <div className="why-grid">
            {WHY.map((item, i) => (
              <div className="why-card" key={i}><div className="why-icon">{item.icon}</div><div className="why-title">{item.title}</div><div className="why-desc">{item.desc}</div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="cta-inner">
          <div className="section-tag" style={{justifyContent:'center',marginBottom:'20px'}}>Get Started</div>
          <h2 className="cta-title">Ready to Transform<br/>Your Production?</h2>
          <p className="cta-sub">Talk to our specialists today. Fast quotes, American-made quality, worldwide shipping.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-gold">Get a Free Quote →</Link>
            <Link href="/machinery" className="btn btn-ghost">Browse Machinery</Link>
          </div>
        </div>
      </section>
    </>
  );
}

const CATS = [
  { value:'all', label:'All Machines' },
  { value:'Raised Panel Machines', label:'Raised Panel' },
  { value:'Door Machines', label:'Door Machines' },
  { value:'Cope/Tenon Machines', label:'Cope / Tenon' },
  { value:'Miter Machines', label:'Miter' },
  { value:'Shape & Sand Machines', label:'Shape & Sand' },
  { value:'Stile/Rail Machines', label:'Stile / Rail' },
  { value:'Line Boring Machines', label:'Line Boring' },
  { value:'Arch Machines', label:'Arch' },
  { value:'Assembly Tables', label:'Assembly' },
];

const WHY = [
  { icon:'🇺🇸', title:'Made in the USA', desc:'Every machine built in our Phoenix, AZ facility with domestic steel and American craftsmanship.' },
  { icon:'⚙️', title:'55+ Years of Innovation', desc:"Since 1969 we've refined our designs to stay ahead of modern door production demands." },
  { icon:'🔧', title:'Expert Support', desc:'Factory-trained technicians provide installation, training, and lifetime technical support.' },
  { icon:'📦', title:'In-Stock & Ready', desc:'Most models ship within days. Deep parts inventory keeps your downtime minimal.' },
];

const DEMO = [
  { _id:'1', model:'250GT2', name:'The Original Raised Panel Door Machine', category:'Raised Panel Machines', description:'The legendary 250GT2 has been the industry standard for raised panel door production since its introduction.', images:['https://picsum.photos/id/96/600/400'], inStock:true, flashSale:false },
  { _id:'2', model:'2681 CNC', name:'CNC Machining Center', category:'Door Machines', description:'A fully programmable CNC machining center built for high-volume door component production.', images:['https://picsum.photos/id/20/600/400'], inStock:true, flashSale:true },
  { _id:'3', model:'313GT', name:'Miter Machine', category:'Miter Machines', description:'Accurate miter cuts on door frames and cabinet components with dual-blade capability.', images:['https://picsum.photos/id/250/600/400'], inStock:true, flashSale:false },
  { _id:'4', model:'410', name:'Shape & Sand Machine', category:'Shape & Sand Machines', description:'Combines shaping and sanding in one pass for door panels and frame components.', images:['https://picsum.photos/id/350/600/400'], inStock:true, flashSale:false },
];
