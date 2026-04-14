import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronRight, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EASE_OUT } from '../lib/animation';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

function CountUp({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1500;
          const step = (end / duration) * 16;
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { value: 500, suffix: '+', label: 'Clients' },
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 95, suffix: '%', label: 'Success Rate' },
];

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="grid-2" style={{ minHeight: '80vh', alignItems: 'center' }}>
          {/* Left Content */}
          <div>
            <motion.div {...fadeUp(0.1)}>
              <span className="hero-badge" id="hero-uk-badge">
                🇬🇧 UK-Based Online Coach
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.25)}
              className="section-title"
              style={{ marginBottom: '1.5rem', lineHeight: 1.05 }}
            >
              Transform Your Body.<br />
              <span className="gold-gradient-text">Elevate Your Life.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.4)}
              className="section-subtitle"
              style={{ marginBottom: '2.5rem' }}
            >
              Customized training programs, meal plans & 1-on-1 coaching to help you
              build muscle, burn fat and become the best version of yourself.
            </motion.p>

            {/* Stats */}
            <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
              {stats.map(stat => (
                <div key={stat.label} className="stat-card" id={`hero-stat-${stat.label.replace(/\s+/g, '-').toLowerCase()}`}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--color-gold)', lineHeight: 1 }}>
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 500, marginTop: '0.25rem' }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.65)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="contact" smooth duration={600} offset={-80}>
                <button className="btn-gold" id="hero-cta-get-program">
                  Get My Program <ChevronRight size={18} />
                </button>
              </Link>
              <Link to="transformations" smooth duration={600} offset={-80}>
                <button className="btn-outline" id="hero-cta-see-transformations">
                  <Play size={16} /> See Transformations
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Right — Coach Photo */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}
            className="hero-image-container"
            style={{ position: 'relative' }}
          >
            <img src="/samuel.jpg" alt="Coach Samuel - UK Personal Trainer" />
            <div className="hero-glow" />

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              style={{
                position: 'absolute',
                bottom: '2rem',
                left: '-1.5rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '12px',
                padding: '0.75rem 1.25rem',
                backdropFilter: 'blur(10px)',
                zIndex: 2,
              }}
            >
              <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Certified Coach
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                5+ Years ⭐
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
