import { Container, Card } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function WhyChooseUs() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  const benefits = [
    {
      icon: '🎯',
      title: 'Structured Process',
      description:
        'Every project follows a systematic approach ensuring consistency and quality at every stage.',
    },
    {
      icon: '👁️',
      title: 'Expert Supervision',
      description:
        'Our experienced team oversees every detail, guaranteeing professional execution and attention.',
    },
    {
      icon: '🎨',
      title: 'Quality Materials',
      description:
        'We source only premium materials and guide clients on proper selection for optimal results.',
    },
    {
      icon: '💬',
      title: 'Transparent Communication',
      description:
        'Clear timelines, honest assessments, and regular updates keep clients informed throughout.',
    },
    {
      icon: '💰',
      title: 'Competitive Pricing',
      description:
        'Best value for money without compromising on quality or professional standards.',
    },
    {
      icon: '✓',
      title: 'Warranty Backed',
      description:
        'Confidence in our workmanship backed by comprehensive warranties on all projects.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="why" className="py-24 px-4 md:px-0 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute -top-40 right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-32 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl" />

      <Container>
        <motion.div className="text-center mb-20" {...revealProps}>
          <motion.div
            className="inline-block text-sm font-medium text-primary-dark uppercase tracking-widest mb-6 px-4 py-2 bg-primary/10 rounded-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Why Clients Choose Us
          </motion.div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-text mb-6 leading-tight">
            Built on Process. Delivered with Precision.
          </h2>

          <p className="text-lg text-slate font-light max-w-3xl mx-auto leading-relaxed">
            Every decision we make is rooted in structure — from first assessment to final
            handover.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <motion.div
                className="h-full bg-gradient-to-br from-white to-grey rounded-2xl p-8 border border-white/50 transition-colors group cursor-pointer why-card sr-3d"
              >
                <motion.div
                  className="text-5xl mb-6 inline-block"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2 }}
                >
                  {benefit.icon}
                </motion.div>

                <h3 className="font-serif text-xl font-bold text-text mb-3 group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>

                <p className="text-slate font-light leading-relaxed">{benefit.description}</p>

                {/* Accent line */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-primary to-primary-dark rounded-full mt-6"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

