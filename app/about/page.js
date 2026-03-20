export const metadata = {
  title: 'About Us | Unique Machine & Tool Co.',
  description: 'Learn about Unique Machine & Tool Co. — 55+ years of American craftsmanship in door production machinery from Phoenix, Arizona.',
};
export default function AboutPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="section-tag">Our Story</div>
          <h1 className="section-title">Crafting Excellence<br/>Since 1969</h1>
          <p className="section-sub">From a small American workshop in Phoenix, Arizona to an industry-leading manufacturer trusted by door and cabinet makers worldwide.</p>
        </div>
      </div>
      <section className="about-story">
        <div className="about-story-inner">
          <div>
            <div className="section-tag">Our Workshop</div>
            <h2 className="section-title" style={{fontSize:'clamp(28px,4vw,42px)',marginBottom:'20px'}}>Built to Last,<br/>Engineered to Perform</h2>
            <p style={{fontSize:'14px',color:'var(--muted)',lineHeight:'1.8',marginBottom:'18px'}}>The story of Unique Machine & Tool Co. began in 1969 with one goal: to build the finest door production equipment in the world. Our founder believed American craftsmanship, combined with relentless innovation, could set a new standard for the industry.</p>
            <p style={{fontSize:'14px',color:'var(--muted)',lineHeight:'1.8',marginBottom:'18px'}}>Based in Phoenix, Arizona, our state-of-the-art facility employs skilled machinists and engineers with decades of combined experience. Unique has its own welding, CNC machine shop, and electrical controls assembly departments all on campus — controlling quality from raw steel to finished machine.</p>
            <p style={{fontSize:'14px',color:'var(--muted)',lineHeight:'1.8'}}>Our machines are trusted by leading cabinet shops, door manufacturers, and custom woodworking businesses across North America and around the world.</p>
          </div>
          <div className="about-img-grid">
            <div className="about-img-main"><img src="https://picsum.photos/id/50/800/400" alt="Factory"/></div>
            <div className="about-img-sm"><img src="https://picsum.photos/id/69/400/320" alt="Workshop"/></div>
            <div className="about-img-sm"><img src="https://picsum.photos/id/119/400/320" alt="Machines"/></div>
          </div>
        </div>
      </section>
      <section className="timeline-section">
        <div className="timeline-inner">
          <div className="timeline-head">
            <div className="section-tag">Our Journey</div>
            <h2 className="section-title">55+ Years of Innovation</h2>
          </div>
          <div className="timeline">
            {[
              { year:'1969', title:'Founded in Phoenix, AZ', body:'Unique Machine & Tool Co. was established with a mission to engineer superior door production machinery right here in America.' },
              { year:'1985', title:'The 250GT Series Launch', body:'Introduction of the original 250GT Raised Panel Door Machine — 1 man, 1 door, 2 minutes. Thousands sold worldwide.' },
              { year:'1998', title:'Expanded Product Line', body:'Growing demand led to factory expansion and a broader range — cope, tenon, miter, stile/rail, arch, and line boring systems.' },
              { year:'2010', title:'CNC Revolution', body:'Launch of the 2681, 2720, and 2702 CNC series — bringing computer-controlled precision to door manufacturers at every scale.' },
              { year:'2024+', title:'The Next Chapter', body:'Continuing to innovate with smarter controls, tighter tolerances, and expanded global support including the Middle East.' },
            ].map((item, i) => (
              <div className="tl-item" key={i}>
                <div className="tl-dot"/>
                <div className="tl-card">
                  <div className="tl-year">{item.year}</div>
                  <div className="tl-title">{item.title}</div>
                  <div className="tl-body">{item.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
