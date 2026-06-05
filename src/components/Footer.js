'use client';
import Link from 'next/link';
import styles from './Footer.module.css';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Our Team', href: '/team' },
  { label: 'Bridal', href: '/bridal' },
  { label: 'Offers', href: '/offers' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Hair', href: '/services?cat=Hair' },
  { label: 'Skin & Face', href: '/services?cat=Skin+%26+Face' },
  { label: 'Makeup', href: '/services?cat=Makeup' },
  { label: 'Nails', href: '/services?cat=Nails' },
  { label: 'Body', href: '/services?cat=Body' },
  { label: "Men's Grooming", href: "/services?cat=Men's+Grooming" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Col 1 — Logo & About */}
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M24 4L20 8L16 6L18 10L14 12L18 14L24 42L30 14L34 12L30 10L32 6L28 8L24 4Z" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M24 12L20 28L24 42L28 28L24 12Z" fill="#d4af37" fillOpacity="0.15"/>
                <circle cx="24" cy="4" r="1.5" fill="#d4af37" opacity="0.8"/>
              </svg>
              <span>V UNISEX SALON</span>
            </Link>
            <p className={styles.tagline}>Trendsetting Looks, Premium Care.</p>
            <p className={styles.blurb}>
              Delhi&apos;s top-rated unisex salon in Saket. Expert stylists, L&apos;Oréal professional products,
              and a welcoming space for everyone.
            </p>
            <div className={styles.socials}>
              <a href="https://www.instagram.com/v_unisex_salon_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialIcon}>📷</a>
              <a href="https://wa.me/+919990285515" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={styles.socialIcon}>💬</a>
              <a href="https://www.google.com/maps/search/V+Unisex+Salon+Saket+New+Delhi" target="_blank" rel="noopener noreferrer" aria-label="Google Maps" className={styles.socialIcon}>📍</a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Services</h4>
            <ul className={styles.linkList}>
              {serviceLinks.map(s => (
                <li key={s.label}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact Info</h4>
            <div className={styles.contactInfo}>
              <p>📍 Shop No. 10, Mini Market, J Block, Saket, New Delhi 110017</p>
              <p><a href="tel:+919990285515">📞 +91 99902 85515</a></p>
              <p>🕐 8:30 AM – 9:00 PM (All Days)</p>
            </div>
            <a
              href="https://wa.me/+919990285515?text=Hi%2C%20I%20want%20to%20book%20an%20appointment%20at%20V%20Unisex%20Salon"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ marginTop: 'var(--space-4)', width: '100%', justifyContent: 'center' }}
            >
              Book on WhatsApp
            </a>
          </div>
        </div>

        <hr className="gold-line" style={{ margin: 'var(--space-10) 0 var(--space-6)' }} />

        <div className={styles.bottom}>
          <p>© 2025 V Unisex Salon. Owned by Manocha Brothers. Saket, New Delhi.</p>
          <p>Made with ❤️ in Delhi</p>
        </div>
      </div>
    </footer>
  );
}
