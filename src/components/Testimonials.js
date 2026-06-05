'use client';
import { useState, useEffect, useCallback } from 'react';
import styles from './Testimonials.module.css';

const reviews = [
  {
    text: "I had an amazing experience with Faizan at this salon! He was extremely professional, knowledgeable, and super helpful throughout the entire service.",
    name: 'Akshit Bansal',
    service: 'Facial',
    stars: 5,
  },
  {
    text: "I got a mullet haircut and beard styling done. The stylist Faizan did an excellent job and styled both the haircut and beard perfectly.",
    name: 'Naresh (Local Guide)',
    service: 'Haircut + Beard',
    stars: 5,
  },
  {
    text: "Kashish Rajput gave me an awesome haircut, the services are top notch!",
    name: 'Anonymous',
    service: 'Haircut',
    stars: 5,
  },
  {
    text: "Very good service, very good behaviour of Owner and every staff.",
    name: 'Google Review',
    service: '',
    stars: 5,
  },
  {
    text: "I did my hair cut and waxing and had a fantastic experience.",
    name: 'Google Review',
    service: 'Haircut + Waxing',
    stars: 5,
  },
  {
    text: "He carefully understood exactly what I wanted and delivered the perfect haircut just the way I had imagined.",
    name: 'Ajay Singh',
    service: 'Haircut',
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Desktop shows 3 at a time, we step by 1
  const maxIndex = reviews.length - 1;

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % reviews.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section className={`section ${styles.testimonials}`}>
      <div className={styles.grain} aria-hidden="true"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header" data-aos="fade-up">
          <span className="section-label">WHAT CLIENTS SAY</span>
          <h2 className="section-title">126 Reasons to <span className="gold-text">Trust</span> Us</h2>
        </div>

        <div
          className={styles.carouselWrap}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div
            className={styles.track}
            style={{ transform: `translateX(-${current * (100 / 3)}%)` }}
          >
            {reviews.map((review, i) => (
              <div className={styles.card} key={i}>
                <div className={styles.stars}>
                  {'★'.repeat(review.stars).split('').map((s, j) => (
                    <span key={j} className={styles.star}>★</span>
                  ))}
                </div>
                <div className={styles.quoteDecor}>&ldquo;</div>
                <p className={styles.text}>{review.text}</p>
                <div className={styles.footer}>
                  <span className={styles.name}>{review.name}</span>
                  {review.service && <span className={styles.service}>{review.service}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className={styles.dots}>
          {reviews.map((_, i) => (
            <button
              key={i}
              className={`carousel-dot ${current === i ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        {/* Google Rating Bar */}
        <div className={styles.googleBar} data-aos="fade-up">
          <div className={styles.googleRating}>
            <span className={styles.googleStar}>⭐</span>
            <span className={styles.googleScore}>4.9 / 5 on Google</span>
            <span className={styles.googleCount}>Based on 126 reviews</span>
          </div>
          <a
            href="https://www.google.com/maps/search/V+Unisex+Salon+Saket+New+Delhi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Read All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
