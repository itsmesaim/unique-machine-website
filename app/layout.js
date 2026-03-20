import './globals.css';
import NavbarClient from '@/components/NavbarClient';
import Link from 'next/link';

export const metadata = {
  title: 'Unique Machine & Tool Co. | Door Production Solutions Since 1969',
  description: 'World-class woodworking and door production machinery. USA-made machines trusted by manufacturers worldwide. CNC machines, raised panel door machines, cope machines and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      </head>
      <body>
        <NavbarClient />
        <main style={{ paddingTop: '68px' }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-top">
        {/* Brand */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'4px' }}>
            <div className="logo-badge">UM</div>
            <div>
              <div className="footer-logo-name">UNIQUE</div>
              <div className="footer-logo-sub">Machine &amp; Tool Co.</div>
            </div>
          </div>
          <p className="footer-desc">Your complete solution to door production. Made in the USA since 1969. Trusted by leading manufacturers worldwide.</p>
          <div style={{ marginTop:'20px', display:'flex', flexDirection:'column', gap:'6px' }}>
            <div style={{ fontSize:'12px', color:'var(--muted)' }}>📍 4232 E. Magnolia St., Phoenix, AZ 85034</div>
            <div style={{ fontSize:'12px', color:'var(--muted)' }}>📞 <a href="tel:+16024701911" style={{ color:'var(--gold)' }}>(602) 470-1911</a></div>
            <div style={{ fontSize:'12px', color:'var(--muted)' }}>✉️ <a href="mailto:sales@uniquemachine.com" style={{ color:'var(--gold)' }}>sales@uniquemachine.com</a></div>
          </div>
        </div>

        {/* Machinery */}
        <div>
          <div className="footer-col-title">Machinery</div>
          <div className="footer-links">
            <Link href="/machinery?cat=Raised+Panel+Machines" className="footer-link">Raised Panel Machines</Link>
            <Link href="/machinery?cat=Door+Machines" className="footer-link">Door Machines</Link>
            <Link href="/machinery?cat=Cope%2FTenon+Machines" className="footer-link">Cope/Tenon Machines</Link>
            <Link href="/machinery?cat=Miter+Machines" className="footer-link">Miter Machines</Link>
            <Link href="/machinery?cat=Shape+%26+Sand+Machines" className="footer-link">Shape &amp; Sand</Link>
            <Link href="/machinery?cat=Stile%2FRail+Machines" className="footer-link">Stile/Rail Machines</Link>
            <Link href="/machinery?cat=Line+Boring+Machines" className="footer-link">Line Boring</Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <div className="footer-col-title">Company</div>
          <div className="footer-links">
            <Link href="/about" className="footer-link">About Us</Link>
            <Link href="/contact" className="footer-link">Contact</Link>
            <Link href="/contact" className="footer-link">Request a Quote</Link>
            <a href="https://uniquemachine.com" target="_blank" className="footer-link">Original Website</a>
          </div>
        </div>

        {/* Support */}
        <div>
          <div className="footer-col-title">Support</div>
          <div className="footer-links">
            <a href="mailto:service@uniquemachine.com" className="footer-link">Parts &amp; Service</a>
            <a href="mailto:service@uniquemachine.com" className="footer-link">Technical Support</a>
            <a href="mailto:sales@uniquemachine.com" className="footer-link">Sales Inquiries</a>
            <a href="tel:+16024701911" className="footer-link">(602) 470-1911</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">&copy; 2026 Unique Machine &amp; Tool Co. All rights reserved. Made in the USA 🇺🇸</div>
        <div className="footer-contact-line">
          <a href="mailto:sales@uniquemachine.com">sales@uniquemachine.com</a>
          <a href="mailto:service@uniquemachine.com">service@uniquemachine.com</a>
          <a href="tel:+16024701911">(602) 470-1911</a>
        </div>
      </div>
    </footer>
  );
}
