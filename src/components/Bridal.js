'use client';
import styles from './Bridal.module.css';

const packages = [
  {
    name: 'The Radiance Package',
    subtitle: 'Pre-Bridal Prep',
    price: '₹12,000',
    tag: 'Most Popular',
    duration: '30 days before wedding',
    items: [
      '4 Pre-bridal facials',
      'Full body D-Tan (2 sessions)',
      'Eyebrow shaping + threading (3 times)',
      'Manicure + Pedicure (2 sessions)',
      'Waxing (full body, 2 sessions)',
    ],
    highlighted: false,
  },
  {
    name: 'The Golden Bride',
    subtitle: 'Complete Bridal',
    price: '₹22,000',
    tag: '⭐ Premium Pick',
    duration: '45-day complete package',
    items: [
      'Everything in Radiance Package',
      'Bridal Makeup (HD Airbrush)',
      'Saree/Lehenga Draping',
      'Hair Styling (bridal updo or open style)',
      'Mehendi Function Makeup',
      'Sangeet/Cocktail Makeup',
      'Nail Art (bridal design)',
    ],
    highlighted: true,
  },
  {
    name: 'The Royal Experience',
    subtitle: 'Luxury All-Inclusive',
    price: '₹35,000',
    tag: 'Full Experience',
    duration: '60-day luxury journey',
    items: [
      'Everything in Golden Bride',
      'Keratin/Smoothening treatment',
      '6 Gold Facials',
      'Body Polishing (2 sessions)',
      'Groom Grooming Package',
      '1 Trial Makeup Session',
    ],
    highlighted: false,
  },
];

const features = [
  "🏆 L'Oréal Professionnel Products Only",
  '🎨 Trial Session Included',
  '📸 Makeup Artist Portfolio Available',
  '💬 WhatsApp Consultation Free',
];

export default function Bridal() {
  return (
    <section id="bridal" className={`section ${styles.bridal}`}>
      <div className={styles.bgGlow}></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <hr className="gold-line" style={{ marginBottom: 'var(--space-10)' }} />

        <div className="section-header" data-aos="fade-up">
          <span className="section-label">BRIDAL COLLECTION</span>
          <h2 className={styles.bridalTitle}>Bridal Beauty — Your Most <span className="gold-text">Precious</span> Day</h2>
          <p className="section-subtitle">
            From pre-bridal glow treatments to the final bridal look on your big day — our specialists craft
            a complete bridal journey tailored to you.
          </p>
        </div>

        {/* Package Cards */}
        <div className={styles.grid}>
          {packages.map((pkg, i) => (
            <div
              className={`${styles.card} ${pkg.highlighted ? styles.cardHighlighted : ''}`}
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <div className={styles.cardTag}>{pkg.tag}</div>
              <h3 className={styles.cardName}>{pkg.name}</h3>
              <p className={styles.cardSubtitle}>{pkg.subtitle}</p>
              <p className={styles.cardPrice}>{pkg.price}</p>
              <p className={styles.cardDuration}>{pkg.duration}</p>

              <ul className={styles.cardList}>
                {pkg.items.map((item, j) => (
                  <li key={j} className={styles.cardItem}>
                    <span className={styles.check}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/+919990285515?text=${encodeURIComponent(`Hi V Unisex Salon! I'm interested in the ${pkg.name} bridal package (${pkg.price}). Please share more details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-gold ${styles.cardBtn}`}
              >
                Book Consultation →
              </a>
            </div>
          ))}
        </div>

        {/* Feature Strip */}
        <div className={styles.featureStrip} data-aos="fade-up">
          {features.map((f, i) => (
            <span className={styles.feature} key={i}>{f}</span>
          ))}
        </div>

        {/* Testimonial */}
        <div className={styles.testimonial} data-aos="fade-up">
          <div className={styles.quoteIcon}>&ldquo;</div>
          <p className={styles.quoteText}>
            My wedding day was perfect. The team at V Unisex Salon made me feel like an absolute queen —
            the makeup lasted all day and night!
          </p>
          <p className={styles.quoteAuthor}>— Priya S., Bride, 2025 ⭐⭐⭐⭐⭐</p>
        </div>
      </div>
    </section>
  );
}
