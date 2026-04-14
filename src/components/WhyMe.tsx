import { motion } from 'framer-motion';

const reasons = [
  {
    id: 'personalized',
    emoji: '🎯',
    title: '100% Personalized',
    description:
      'No generic plans. Every program is built specifically for you — your goals, your schedule, your body.',
  },
  {
    id: 'support',
    emoji: '📱',
    title: 'Full Online Support',
    description:
      'Daily messaging, weekly check-ins, always available. You\'re never alone on your journey.',
  },
  {
    id: 'science',
    emoji: '📊',
    title: 'Science-Based Methods',
    description:
      'Evidence-based training and nutrition, no bro-science. Real methods that produce real results consistently.',
  },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="whyme-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span className="section-label">Why Coach Samuel</span>
          <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
            Why <span className="gold-gradient-text">Choose Me?</span>
          </h2>
        </motion.div>

        <div className="grid-3">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.id}
              className="why-card"
              id={`why-${reason.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <span className="why-icon">{reason.emoji}</span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--color-text-primary)' }}>
                {reason.title}
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
