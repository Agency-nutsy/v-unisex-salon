'use client';
import styles from './Contact.module.css';

const hours = [
  { day: 'Monday', time: '8:30 AM – 9:00 PM' },
  { day: 'Tuesday', time: '8:30 AM – 9:00 PM' },
  { day: 'Wednesday', time: '8:30 AM – 9:00 PM' },
  { day: 'Thursday', time: '8:30 AM – 9:00 PM' },
  { day: 'Friday', time: '8:30 AM – 9:00 PM' },
  { day: 'Saturday', time: '8:30 AM – 9:00 PM' },
  { day: 'Sunday', time: '8:30 AM – 9:00 PM' },
];

export default function Contact() {
  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className={`container ${styles.grid}`}>
        {/* Left — Info */}
        <div className={styles.info} data-aos="fade-right">
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="section-title">Find Us in <span className="gold-text">Saket</span></h2>

          <div className={styles.addressCard}>
            <div className={styles.addressRow}>
              <span>📍</span>
              <div>
                <strong>Address</strong>
                <p>Shop No. 10, Mini Market, 27, J Block, Saket, New Delhi, Delhi 110017</p>
              </div>
            </div>
            <div className={styles.addressRow}>
              <span>🕐</span>
              <div>
                <strong>Open Hours</strong>
                <p>8:30 AM – 9:00 PM, All Days</p>
              </div>
            </div>
            <div className={styles.addressRow}>
              <span>📞</span>
              <div>
                <strong>Phone</strong>
                <a href="tel:+919990285515">+91 99902 85515</a>
              </div>
            </div>

            <div className={styles.btns}>
              <a href="https://wa.me/+919990285515?text=Hi%2C%20I%20want%20to%20book%20an%20appointment%20at%20V%20Unisex%20Salon" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                💬 WhatsApp Us
              </a>
              <a href="tel:+919990285515" className="btn-outline">
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Hours Table */}
          <div className={styles.hours}>
            <h3 className={styles.hoursTitle}>Hours of Operation</h3>
            {hours.map((h, i) => (
              <div className={`${styles.hourRow} ${i % 2 === 0 ? styles.hourRowAlt : ''}`} key={i}>
                <span>{h.day}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className={styles.socials}>
            <a href="https://www.instagram.com/v_unisex_salon_/" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
              📷 @v_unisex_salon_
            </a>
            <a href="https://wa.me/+919990285515" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
              💬 WhatsApp
            </a>
            <a href="https://www.google.com/maps/search/V+Unisex+Salon+Saket+New+Delhi" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
              📍 Google Maps
            </a>
          </div>
        </div>

        {/* Right — Map */}
        <div className={styles.mapWrap} data-aos="fade-left">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.3!2d77.2188!3d28.5245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zViBVbmlzZXggU2Fsb24!5e0!3m2!1sen!2sin!4v1!"
            width="100%"
            height="500"
            style={{
              border: 0,
              borderRadius: 'var(--radius-lg)',
              filter: 'grayscale(100%) invert(90%) contrast(85%)',
            }}
            allowFullScreen
            loading="lazy"
            title="V Unisex Salon Location on Google Maps"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
