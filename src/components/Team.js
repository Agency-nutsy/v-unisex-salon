'use client';
import styles from './Team.module.css';

const team = [
  {
    name: 'Faizan',
    role: 'Senior Stylist',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Faizan is our lead stylist, celebrated by clients for precision haircuts, mullet styling, and expert facials. His calm professionalism and attention to detail have earned him a devoted following.',
    tags: ['✂️ Haircuts', '🎨 Colour'],
  },
  {
    name: 'Kashish Rajput',
    role: 'Hair Specialist',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: 'Kashish brings creative flair to every style, specialising in colour transformations and keratin treatments. Clients rave about her ability to deliver exactly what they envision.',
    tags: ['💇 Styling', '✨ Keratin'],
  },
  {
    name: 'Priya',
    role: 'Beauty Expert',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    bio: 'Priya is our skincare and makeup specialist, known for flawless bridal looks and rejuvenating facials. Her gentle approach and keen eye make every client feel pampered.',
    tags: ['👰 Bridal', '🧖 Facials'],
  },
];

export default function Team() {
  return (
    <section id="team" className={`section ${styles.team}`}>
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">MEET THE EXPERTS</span>
          <h2 className="section-title">The Artists Behind Your <span className="gold-text">Look</span></h2>
        </div>

        <div className={styles.grid}>
          {team.map((member, i) => (
            <div className={styles.card} key={i} data-aos="fade-up" data-aos-delay={i * 150}>
              <div className={styles.imageWrap}>
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role} at V Unisex Salon`}
                  width={400}
                  height={500}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.imageOverlay}>
                  <h3 className={styles.cardName}>{member.name}</h3>
                </div>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.cardRole}>{member.role}</span>
                <p className={styles.cardBio}>{member.bio}</p>
                <div className={styles.stars}>
                  {'★★★★★'.split('').map((s, j) => <span key={j} className={styles.star}>{s}</span>)}
                  <span className={styles.recommended}>Highly Recommended</span>
                </div>
                <div className={styles.tags}>
                  {member.tags.map((tag, j) => (
                    <span className={styles.tag} key={j}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
