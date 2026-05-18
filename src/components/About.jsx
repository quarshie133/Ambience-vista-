import { Container } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function About() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  const stats = [
    { number: '500+', label: 'Projects Completed', icon: '🏢' },
    { number: '10+', label: 'Years Experience', icon: '⭐' },
    { number: '98%', label: 'Client Satisfaction', icon: '😊' },
    { number: '25+', label: 'Expert Team Members', icon: '👥' },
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="about" className="py-24 px-4 md:px-0 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <Container>
        <motion.div className="text-center mb-20" {...revealProps}>
          <motion.div
            className="inline-block text-sm font-medium text-primary-dark uppercase tracking-widest mb-6 px-4 py-2 bg-primary/10 rounded-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            About Ambience Vista
          </motion.div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-text mb-6 leading-tight">
            Raising the Standard of Painting in Ghana
          </h2>

          <p className="text-lg text-slate font-light max-w-3xl mx-auto leading-relaxed">
            We are committed to providing premium painting services with a focus on
            structure, quality, and client satisfaction. Our approach goes beyond
            traditional painting to deliver lasting results.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <motion.div
                className="p-8 bg-gradient-to-br from-cream to-grey rounded-2xl hover:shadow-xl transition-all duration-300 cursor-pointer border border-white/50"
                whileHover={{ scale: 1.05, translateY: -5 }}
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-3">
                  {stat.number}
                </div>
                <div className="text-sm text-slate font-medium">{stat.label}</div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional info section */}
        <motion.div
          className="mt-20 grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            {
              title: 'Quality Focused',
              description: 'Every project meets our rigorous quality standards',
            },
            {
              title: 'Client Centric',
              description: 'Your satisfaction is our top priority',
            },
            {
              title: 'Professional Team',
              description: 'Experienced painters and supervisors',
            },
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-gradient-to-br from-primary/5 to-primary-light/5 rounded-xl border border-primary/10">
              <h3 className="font-serif text-xl font-bold text-text mb-2">{item.title}</h3>
              <p className="text-slate font-light">{item.description}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

