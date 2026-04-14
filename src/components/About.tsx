import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { EASE_OUT } from '../lib/animation';

const certs = [
  'Certified Personal Trainer',
  'Nutrition Coach',
  'Online Coaching Specialist',
];

const fadeInView = (direction: 'left' | 'right', delay = 0) => ({
  initial: { opacity: 0, x: direction === 'left' ? -60 : 60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, delay, ease: EASE_OUT },
});

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="grid-2">
          {/* Left — Photo */}
          <motion.div {...fadeInView('left')} className="about-image-wrapper">
            <img src="/samuel.jpg" alt="Coach Samuel - Personal Trainer UK" />
          </motion.div>

          {/* Right — Content */}
          <motion.div {...fadeInView('right', 0.15)}>
            <span className="section-label">About Me</span>
            <h2 className="section-title" style={{ margin: '0.75rem 0 1.5rem' }}>
              About <span className="gold-gradient-text">Coach Samuel</span>
            </h2>

            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: '1.75rem', fontSize: '1rem' }}>
              Samuel is a certified personal trainer and nutrition coach based in the UK with over 5 years of experience
              transforming bodies and mindsets. His approach combines science-based training with sustainable nutrition
              strategies tailored to each individual — whether you want to build muscle, lose fat, or completely
              transform your lifestyle.
            </p>

            {/* Certifications */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {certs.map((cert, i) => (
                <motion.div
                  key={cert}
                  className="cert-badge"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  id={`about-cert-${i}`}
                >
                  <CheckCircle size={16} color="var(--color-gold)" />
                  {cert}
                </motion.div>
              ))}
            </div>

            {/* Philosophy Quote */}
            <motion.div
              className="philosophy-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-gold)', marginBottom: '0.5rem' }}>
                My Philosophy
              </p>
              <p style={{ fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--color-text-primary)', lineHeight: 1.7, fontWeight: 500 }}>
                "No shortcuts. No gimmicks. Just proven methods, consistency and real results."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
