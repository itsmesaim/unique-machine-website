'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

// ALL real categories from uniquemachine.com schema
const MACHINES = [
  '250GT2 – The Original Raised Panel Door Machine',
  '2681 CNC – CNC Machining Center',
  '2720 CNC – 18-Tool CNC Door Machine',
  '2702 CNC – CNC Door Machine',
  '310 – Cope Machine',
  '310GT – Cope Machine GT',
  '313GT – Miter Machine',
  '318 – Stile Machine',
  '410 – Shape & Sand Machine',
  '412 – Shape & Sand Machine',
  '515 – Line Boring Machine',
  '265 – Cope Machine',
  'Other / Not Listed',
];

function ContactForm() {
  const searchParams = useSearchParams();
  const machinePrefill = searchParams.get('machine') || '';
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', company:'', machine:machinePrefill, message:'' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { if (machinePrefill) setForm(f => ({ ...f, machine: machinePrefill })); }, [machinePrefill]);
  function setField(f, v) { setForm(p => ({ ...p, [f]: v })); }

  async function handleSubmit(e) {
    e.preventDefault(); setSending(true); setError('');
    try {
      const res = await fetch('/api/inquiry', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name:`${form.firstName} ${form.lastName}`.trim(), email:form.email, phone:form.phone, company:form.company, machine:form.machine, message:form.message }),
      });
      const data = await res.json();
      if (data.ok) setSent(true);
      else setError(data.error || 'Something went wrong. Please try again.');
    } catch { setError('Network error. Please try again.'); }
    finally { setSending(false); }
  }

  if (sent) return (
    <div className="contact-form-card" style={{textAlign:'center',padding:'60px 36px'}}>
      <div style={{fontSize:'48px',marginBottom:'16px'}}>✅</div>
      <div className="form-title" style={{marginBottom:'12px'}}>Message Sent!</div>
      <p style={{color:'var(--muted)',fontSize:'14px',lineHeight:'1.7'}}>Thank you for reaching out. Our specialists will respond within 24 business hours.</p>
    </div>
  );

  return (
    <div className="contact-form-card">
      <div className="form-title">Send Us a Message</div>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div><label className="form-label">First Name *</label><input required type="text" className="form-control" placeholder="John" value={form.firstName} onChange={e=>setField('firstName',e.target.value)}/></div>
          <div><label className="form-label">Last Name *</label><input required type="text" className="form-control" placeholder="Smith" value={form.lastName} onChange={e=>setField('lastName',e.target.value)}/></div>
        </div>
        <div className="form-group"><label className="form-label">Email Address *</label><input required type="email" className="form-control" placeholder="john@company.com" value={form.email} onChange={e=>setField('email',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Phone</label><input type="tel" className="form-control" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e=>setField('phone',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Company</label><input type="text" className="form-control" placeholder="Smith Cabinets Inc." value={form.company} onChange={e=>setField('company',e.target.value)}/></div>
        <div className="form-group">
          <label className="form-label">Machine of Interest</label>
          <select className="form-control" value={form.machine} onChange={e=>setField('machine',e.target.value)}>
            <option value="">Select a machine...</option>
            {MACHINES.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div className="form-group"><label className="form-label">Message</label><textarea rows={4} className="form-control" placeholder="Tell us about your production needs, volume, and timeline..." value={form.message} onChange={e=>setField('message',e.target.value)}/></div>
        {error && <div style={{color:'#f87171',fontSize:'13px',marginBottom:'12px',padding:'10px',background:'rgba(239,68,68,0.08)',borderRadius:'8px'}}>{error}</div>}
        <button type="submit" className="btn btn-gold btn-full" style={{marginTop:'8px'}} disabled={sending}>
          {sending ? 'Sending...' : 'Send Message →'}
        </button>
      </form>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="section-tag">Get in Touch</div>
          <h1 className="section-title">Request a Quote</h1>
          <p className="section-sub">Tell us about your production needs and our specialists will find the perfect machine for your operation.</p>
        </div>
      </div>
      <section className="contact-section">
        <div className="contact-inner">
          <Suspense fallback={<div className="contact-form-card"><div className="skeleton" style={{height:'400px'}}/></div>}>
            <ContactForm />
          </Suspense>
          <div className="contact-sidebar">
            <div className="contact-info-card">
              <div className="contact-info-title">Contact Information</div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div><div className="contact-label">Address</div><div className="contact-value">4232 E. Magnolia St.<br/>Phoenix, Arizona 85034</div></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div><div className="contact-label">Phone</div><div className="contact-value"><a href="tel:+16024701911">(602) 470-1911</a></div></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📠</div>
                <div><div className="contact-label">Fax</div><div className="contact-value">(602) 470-1916</div></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div><div className="contact-label">Sales</div><div className="contact-value"><a href="mailto:sales@uniquemachine.com">sales@uniquemachine.com</a></div></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🔧</div>
                <div><div className="contact-label">Service &amp; Parts</div><div className="contact-value"><a href="mailto:service@uniquemachine.com">service@uniquemachine.com</a></div></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🌐</div>
                <div><div className="contact-label">Website</div><div className="contact-value"><a href="https://uniquemachine.com" target="_blank">uniquemachine.com</a></div></div>
              </div>
            </div>
            <div className="info-callout">
              <div className="callout-title">⏰ Quick Turnaround</div>
              <div className="callout-body">Our specialists typically respond within <strong style={{color:'var(--white)'}}>24 business hours</strong>. Most in-stock machines ship within 5–7 days.</div>
            </div>
            <div className="info-callout" style={{background:'rgba(255,255,255,0.03)',borderColor:'var(--border)'}}>
              <div className="callout-title" style={{color:'var(--white)'}}>🔧 Dedicated Support Lines</div>
              <div className="callout-body">
                <strong style={{color:'var(--muted)'}}>Parts / Service / Tooling:</strong> Select 1<br/>
                <strong style={{color:'var(--muted)'}}>Sales &amp; Quotes:</strong> Select 2
              </div>
            </div>
            <div className="info-callout" style={{background:'rgba(255,255,255,0.03)',borderColor:'var(--border)'}}>
              <div className="callout-title" style={{color:'var(--white)'}}>🇺🇸 Made in USA</div>
              <div className="callout-body">Every machine is built, assembled, and tested at our Phoenix, Arizona facility before shipping worldwide.</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
