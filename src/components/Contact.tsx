import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', goal: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
            Ready to <span className="gold-gradient-text">Transform?</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Take the first step. Send me a message and let's build your program together.
          </p>
        </motion.div>

        <div className="grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
          {/* Left — Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-gold)',
                  borderRadius: '16px',
                  padding: '3rem',
                  textAlign: 'center',
                }}
              >
                <CheckCircle size={48} color="var(--color-gold)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.75rem' }}>Message Sent! 🎉</h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  Thank you! Coach Samuel will get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} id="contact-form">
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    required
                    className="contact-form-input"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="contact-form-input"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-goal" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>
                    Your Goal *
                  </label>
                  <select
                    id="contact-goal"
                    required
                    className="contact-form-input"
                    value={form.goal}
                    onChange={e => setForm({ ...form, goal: e.target.value })}
                  >
                    <option value="" disabled>Select your goal</option>
                    <option value="lose-weight">Lose Weight</option>
                    <option value="build-muscle">Build Muscle</option>
                    <option value="both">Both (Recomposition)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about yourself, your current fitness level and your goals..."
                    required
                    rows={5}
                    className="contact-form-input"
                    style={{ resize: 'vertical', minHeight: '130px' }}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold"
                  id="contact-submit-btn"
                  disabled={loading}
                  style={{ justifyContent: 'center', padding: '1rem', fontSize: '0.95rem', opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? 'Sending...' : (<><Send size={18} /> Send Message</>)}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right — Info + Quote */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            {/* Contact details */}
            <div style={{
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              padding: '2rem',
            }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--color-gold)' }}>
                Contact Info
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <a
                  href="mailto:coaching.sam.pro@gmail.com"
                  id="contact-email-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(201,168,76,0.1)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={18} color="var(--color-gold)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: '0.15rem' }}>Email</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-gold)' }}>coaching.sam.pro@gmail.com</div>
                  </div>
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(201,168,76,0.1)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={18} color="var(--color-gold)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: '0.15rem' }}>Location</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>United Kingdom 🇬🇧 (Online Worldwide)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote Card */}
            <div className="quote-card">
              <p style={{ fontSize: '1rem', lineHeight: 1.75, color: 'var(--color-text-secondary)', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
                "Every single client that has committed to the process has achieved their goals. The program works — all you need is the decision to start."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', position: 'relative', zIndex: 1 }}>
                <img
                  src="/samuel.jpg"
                  alt="Coach Samuel"
                  style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', objectPosition: 'top center', border: '2px solid var(--color-gold)' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Coach Samuel</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-gold)', fontWeight: 500 }}>Personal Trainer & Nutrition Coach</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
