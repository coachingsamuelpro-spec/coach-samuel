import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronRight } from 'lucide-react';

const transformations = [
  {
    id: 'transform-1',
    image: '/transform1.jpg',
    name: 'Sophie L.',
    flag: '🇬🇧',
    goal: 'Fat Loss & Toning',
    result: 'Lost ~8kg of fat',
    detail: 'Full body recomposition — leaner thighs, tighter core & defined back',
    duration: '10 weeks',
    program: 'Weight Loss Program',
    // This photo shows full front+back comparison — fat on thighs/sides visibly reduced
    startWeight: '~72kg',
    endWeight: '~64kg',
  },
  {
    id: 'transform-2',
    image: '/transform2.jpg',
    name: 'Emma R.',
    flag: '🇬🇧',
    goal: 'Belly & Thigh Fat Loss',
    result: 'Lost ~10kg',
    detail: 'Major reduction of belly fat, slimmer thighs & waist visibly smaller',
    duration: '12 weeks',
    program: 'Cutting Program',
    startWeight: '~78kg',
    endWeight: '~68kg',
  },
  {
    id: 'transform-3',
    image: '/transform3.jpg',
    name: 'Layla M.',
    flag: '🇬🇧',
    goal: 'Body Recomposition',
    result: 'Lost fat, gained muscle',
    detail: 'Remarkable back muscle definition — arms, shoulders & glutes sculpted',
    duration: '16 weeks',
    program: '1-on-1 Online Coaching',
    startWeight: '~80kg',
    endWeight: '~72kg',
  },
];

export default function Transformations() {
  return (
    <section id="transformations" className="transformations-section">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '1rem' }}
        >
          <span className="section-label">Client Results</span>
          <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
            Real Results. <span className="gold-gradient-text">Real People.</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
            Every transformation is a story of dedication and consistency.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid-3">
          {transformations.map((t, i) => (
            <motion.div
              key={t.id}
              className="transform-card"
              id={t.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              {/* Real Before/After Image */}
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={t.image}
                  alt={`${t.name} transformation - Coach Samuel`}
                  style={{
                    width: '100%',
                    height: '300px',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
                {/* Before/After labels overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  display: 'flex',
                  pointerEvents: 'none',
                }}>
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    paddingBottom: '0.6rem',
                  }}>
                    <span style={{
                      background: 'rgba(0,0,0,0.65)',
                      backdropFilter: 'blur(4px)',
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                    }}>
                      Before
                    </span>
                  </div>
                  {/* Gold center divider */}
                  <div style={{ width: '2px', background: 'var(--color-gold)', opacity: 0.8 }} />
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    paddingBottom: '0.6rem',
                  }}>
                    <span style={{
                      background: 'rgba(201,168,76,0.85)',
                      backdropFilter: 'blur(4px)',
                      color: '#000',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                    }}>
                      After
                    </span>
                  </div>
                </div>

                {/* Weight badge top */}
                <div style={{
                  position: 'absolute',
                  top: '0.75rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--color-gold)',
                  color: '#000',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '0.2rem 0.6rem',
                  borderRadius: '100px',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.04em',
                  zIndex: 2,
                }}>
                  {t.startWeight} → {t.endWeight}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '0.2rem' }}>
                      {t.flag} {t.name}
                    </div>
                    <div style={{ color: 'var(--color-gold)', fontWeight: 700, fontSize: '0.9rem' }}>
                      {t.result}
                    </div>
                  </div>
                  <div style={{
                    background: 'rgba(201, 168, 76, 0.1)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '6px',
                    padding: '0.25rem 0.65rem',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--color-gold)',
                    whiteSpace: 'nowrap',
                  }}>
                    {t.duration}
                  </div>
                </div>

                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '0.6rem' }}>
                  {t.detail}
                </p>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: 'var(--color-text-secondary)',
                  background: 'rgba(255,255,255,0.04)',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  📋 {t.program}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '4rem' }}
        >
          <p style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--color-text-primary)' }}>
            Ready to Start <span className="gold-gradient-text">Your Transformation?</span>
          </p>
          <Link to="contact" smooth duration={600} offset={-80}>
            <button className="btn-gold" id="transformations-cta" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
              Start Today <ChevronRight size={20} />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
