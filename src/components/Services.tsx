import { motion } from 'framer-motion';
import { Dumbbell, UtensilsCrossed, TrendingDown, Zap, Video, Flame } from 'lucide-react';
import { Link } from 'react-scroll';

const services = [
  {
    id: 'custom-training',
    title: 'Custom Training Program',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=90',
    description:
      'A fully personalized training program built around your goals, schedule and fitness level. Whether you train at the gym or at home, every session is designed to maximize results. Includes weekly check-ins, video demonstrations and progressive overload planning.',
    keywords: 'personal training program UK, custom workout plan, gym program',
  },
  {
    id: 'meal-plan',
    title: 'Meal Plan & Nutrition',
    icon: UtensilsCrossed,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=90',
    description:
      'Science-based nutrition plans tailored to your body type, goals and food preferences. Whether your goal is muscle gain or fat loss, you\'ll receive a detailed meal plan with macros, food lists, recipes and flexible dieting strategies that fit your lifestyle.',
    keywords: 'meal plan UK, nutrition coach, macro diet plan, flexible dieting',
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss Program',
    icon: TrendingDown,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=90',
    description:
      'A structured fat loss program combining strategic calorie deficit, cardio programming and strength training. No crash diets — just a sustainable, proven approach to losing weight while preserving muscle mass and maintaining energy levels.',
    keywords: 'weight loss coach UK, fat loss program, lose weight fast safely',
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building Program',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=90',
    description:
      'Gain lean muscle mass with a hypertrophy-focused training program and muscle-building nutrition plan. Based on progressive overload, compound movements and optimal recovery protocols. Ideal for beginners to intermediate lifters looking to build a strong, aesthetic physique.',
    keywords: 'muscle building program UK, hypertrophy training, bulk meal plan',
  },
  {
    id: 'online-coaching',
    title: '1-on-1 Online Coaching',
    icon: Video,
    image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600&q=90',
    description:
      'The most comprehensive coaching experience. Full access to Coach Samuel with weekly video check-ins, daily messaging support, program adjustments, nutrition tracking and unlimited advice. Perfect for those who want full accountability and guaranteed results.',
    keywords: 'online personal trainer UK, 1 on 1 coaching, fitness accountability coach',
  },
  {
    id: 'cutting-shredding',
    title: 'Cutting Program (Shredding)',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=90',
    description:
      'Get shredded while keeping your hard-earned muscle. This advanced cutting program combines precise calorie cycling, cardio strategy and training adjustments to bring you to peak condition. Ideal for athletes, bodybuilders or anyone wanting a defined, lean physique.',
    keywords: 'cutting program UK, shredding diet plan, get lean muscle definition',
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span className="section-label">What I Offer</span>
          <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
            Training &amp; <span className="gold-gradient-text">Coaching Programs</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Every program is built specifically for your goals — no cookie-cutter plans, only results.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid-3-services">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                id={`service-${service.id}`}
                aria-label={service.keywords}
              >
                {/* Image */}
                <div className="service-card-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="service-icon-wrapper">
                      <Icon size={22} color="#000" strokeWidth={2.5} />
                    </div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.3 }}>{service.title}</h3>
                  </div>

                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, flex: 1 }}>
                    {service.description}
                  </p>

                  <Link to="contact" smooth duration={600} offset={-80}>
                    <button
                      className="btn-outline"
                      id={`service-cta-${service.id}`}
                      style={{ padding: '0.6rem 1.25rem', fontSize: '0.8rem', width: '100%', justifyContent: 'center' }}
                    >
                      Learn More
                    </button>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
