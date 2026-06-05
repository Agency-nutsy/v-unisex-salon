'use client';
import { useState } from 'react';
import styles from './Services.module.css';

const categories = ['All', 'Hair', 'Skin & Face', 'Makeup', 'Nails', 'Body', "Men's Grooming", 'Bridal'];

const services = [
  // HAIR
  { cat: 'Hair', icon: '✂️', name: 'Haircut & Styling (Women)', desc: 'Expert cut + blowdry + styling for a stunning look.', price: '₹400' },
  { cat: 'Hair', icon: '✂️', name: 'Haircut & Styling (Men)', desc: 'Precision cut + styling with finishing spray.', price: '₹200' },
  { cat: 'Hair', icon: '👶', name: 'Kids Haircut', desc: 'Gentle cut for children, stress-free experience.', price: '₹150' },
  { cat: 'Hair', icon: '🎨', name: 'Hair Colour (Global)', desc: "Full head professional colour using L'Oréal Majirel.", price: '₹1,200' },
  { cat: 'Hair', icon: '🌟', name: 'Highlights / Balayage', desc: "Partial or full highlights using L'Oréal professional.", price: '₹2,000' },
  { cat: 'Hair', icon: '💎', name: 'Keratin Treatment', desc: 'Frizz-free, smooth, shiny hair for 4–6 months.', price: '₹3,500' },
  { cat: 'Hair', icon: '✨', name: 'Smoothening Treatment', desc: 'Semi-permanent straightening with professional care.', price: '₹4,000' },
  { cat: 'Hair', icon: '💆', name: 'Hair Spa / Head Spa', desc: 'Deep conditioning, scalp massage, steam treatment.', price: '₹700' },
  { cat: 'Hair', icon: '💫', name: 'Hair Rebonding', desc: 'Permanent straightening, includes post-treatment care.', price: '₹4,500' },
  { cat: 'Hair', icon: '🔗', name: 'Hair Extensions', desc: 'Clip-in and tape-in extensions for volume and length.', price: '₹3,000' },

  // SKIN & FACE
  { cat: 'Skin & Face', icon: '🧖', name: 'Classic Facial', desc: 'Deep cleanse, toning, massage, and mask.', price: '₹600' },
  { cat: 'Skin & Face', icon: '✨', name: 'Gold Facial', desc: 'Anti-ageing gold-infused treatment for radiant skin.', price: '₹900' },
  { cat: 'Skin & Face', icon: '☀️', name: 'D-Tan Facial / Pack', desc: 'Removes sun tan, brightens complexion instantly.', price: '₹500' },
  { cat: 'Skin & Face', icon: '🧹', name: 'Cleanup', desc: 'Express face cleanup for instant freshness.', price: '₹350' },
  { cat: 'Skin & Face', icon: '🧬', name: 'Anti-Ageing Facial', desc: 'Advanced skin-firming and wrinkle-reduction treatment.', price: '₹1,200' },
  { cat: 'Skin & Face', icon: '🍊', name: 'Fruit Facial', desc: 'Natural fruit enzymes for glowing, refreshed skin.', price: '₹700' },
  { cat: 'Skin & Face', icon: '💡', name: 'Bleach (Face/Full Body)', desc: 'Brightening bleach treatment, professional-grade.', price: '₹300' },
  { cat: 'Skin & Face', icon: '🪡', name: 'Threading', desc: 'Precise eyebrow/upper lip/full face hair removal.', price: '₹50' },

  // MAKEUP
  { cat: 'Makeup', icon: '🎭', name: 'Party Makeup', desc: 'HD or Airbrush makeup for parties and events.', price: '₹2,000' },
  { cat: 'Makeup', icon: '👰', name: 'Bridal Makeup', desc: 'Complete bridal look including draping assistance.', price: '₹8,000' },
  { cat: 'Makeup', icon: '💄', name: 'Pre-Bridal Package', desc: 'Mehendi function, sangeet, and reception makeup.', price: '₹5,000' },
  { cat: 'Makeup', icon: '💍', name: 'Engagement Makeup', desc: 'Elegant, photogenic makeup for your special day.', price: '₹3,500' },

  // NAILS
  { cat: 'Nails', icon: '💅', name: 'Manicure (Basic)', desc: 'Nail shaping, cuticle care, hand massage, polish.', price: '₹350' },
  { cat: 'Nails', icon: '🦶', name: 'Pedicure (Basic)', desc: 'Foot soak, scrub, nail care, massage, polish.', price: '₹400' },
  { cat: 'Nails', icon: '💎', name: 'Gel Nail Extensions', desc: 'Long-lasting gel nails, custom shapes.', price: '₹900' },
  { cat: 'Nails', icon: '🎨', name: 'Nail Art', desc: 'Custom nail art designs, per nail or full set.', price: '₹100/nail' },
  { cat: 'Nails', icon: '🤍', name: 'French Manicure', desc: 'Classic French tip style with clean finish.', price: '₹600' },
  { cat: 'Nails', icon: '🧴', name: 'Spa Manicure / Pedicure', desc: 'Deluxe treatment with mask, paraffin, massage.', price: '₹800' },

  // BODY
  { cat: 'Body', icon: '🍯', name: 'Full Body Waxing', desc: 'Rica/Chocolate/Normal wax available.', price: '₹1,200' },
  { cat: 'Body', icon: '🦵', name: 'Arms / Legs / Underarms', desc: 'Individually priced waxing zones.', price: '₹200' },
  { cat: 'Body', icon: '✨', name: 'Body Polishing', desc: 'Full-body exfoliation for glowing, smooth skin.', price: '₹2,000' },
  { cat: 'Body', icon: '💡', name: 'Body Bleach', desc: 'Full body brightening treatment.', price: '₹1,500' },

  // MEN'S GROOMING
  { cat: "Men's Grooming", icon: '🧔', name: 'Beard Trim & Shaping', desc: 'Precision beard sculpting and styling.', price: '₹150' },
  { cat: "Men's Grooming", icon: '🎨', name: 'Beard Colour', desc: 'Professional colour for beard and moustache.', price: '₹300' },
  { cat: "Men's Grooming", icon: '🧖‍♂️', name: "Men's Facial", desc: "Targeted skincare facial for men's skin concerns.", price: '₹600' },
  { cat: "Men's Grooming", icon: '💆‍♂️', name: 'Head Massage', desc: 'Relaxing scalp and shoulder massage with oil.', price: '₹300' },
  { cat: "Men's Grooming", icon: '🧹', name: 'Ear/Nose/Neck Cleanup', desc: 'Professional grooming for complete cleanliness.', price: '₹100' },
  { cat: "Men's Grooming", icon: '🤲', name: "Men's Manicure / Pedicure", desc: 'Nail care and hand/foot treatment for men.', price: '₹400' },

  // BRIDAL (cross-listed)
  { cat: 'Bridal', icon: '👰', name: 'Bridal Makeup', desc: 'Complete bridal look with draping assistance.', price: '₹8,000' },
  { cat: 'Bridal', icon: '💄', name: 'Pre-Bridal Package', desc: 'Mehendi, sangeet, and reception makeup.', price: '₹5,000' },
  { cat: 'Bridal', icon: '💍', name: 'Engagement Makeup', desc: 'Elegant, photogenic makeup for your day.', price: '₹3,500' },
];

export default function Services() {
  const [activeCat, setActiveCat] = useState('All');

  const filtered = activeCat === 'All' ? services : services.filter(s => s.cat === activeCat);

  return (
    <section id="services" className={`section ribbed-bg ${styles.services}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">WHAT WE OFFER</span>
          <h2 className="section-title">Our <span className="gold-text">Services</span></h2>
          <p className="section-subtitle">From everyday grooming to bridal transformations — we do it all.</p>
        </div>

        {/* Category Tabs */}
        <div className={styles.tabs} data-aos="fade-up" data-aos-delay="100">
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.tab} ${activeCat === cat ? styles.tabActive : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className={styles.grid}>
          {filtered.map((service, i) => (
            <div
              className={styles.card}
              key={`${service.name}-${i}`}
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 50, 300)}
            >
              <div className={styles.cardIcon}>{service.icon}</div>
              <h3 className={styles.cardName}>{service.name}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
              <p className={styles.cardPrice}>Starting from {service.price}</p>
              <div className={styles.cardLine}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
