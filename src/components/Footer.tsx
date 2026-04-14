import { Link } from 'react-scroll';
import { Camera, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Services', to: 'services' },
  { label: 'Transformations', to: 'transformations' },
  { label: 'Contact', to: 'contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <img
                src="/logo.png"
                alt="Coach Samuel Logo"
                style={{ height: 60, width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '280px' }}>
              Transform your body. Elevate your life. UK-based online coaching with real, proven results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '1.25rem' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {quickLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-80}
                  className="footer-link"
                  id={`footer-link-${link.to}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '1.25rem' }}>
              Connect
            </h4>
            <a
              href="mailto:coaching.sam.pro@gmail.com"
              id="footer-email"
              style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', textDecoration: 'none', display: 'block', marginBottom: '1.25rem', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
            >
              coaching.sam.pro@gmail.com
            </a>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                id="footer-social-instagram"
                aria-label="Instagram"
              >
                <Camera size={18} />
              </a>
              <a
                href="mailto:coaching.sam.pro@gmail.com"
                className="social-icon"
                id="footer-social-email"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--color-border)', marginBottom: '1.5rem' }} />

        {/* Bottom */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.82rem' }}>
            © 2026 Coach Samuel. All rights reserved.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.82rem' }}>
            Built by{' '}
            <a
              href="https://www.maroweb.ma"
              target="_blank"
              rel="noopener noreferrer"
              id="footer-maroweb-link"
              style={{ color: 'var(--color-gold)', fontWeight: 600, textDecoration: 'none' }}
            >
              MaroWeb
            </a>
            {' '}– Digital Marketing Agency
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          footer .container > div:last-child {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
