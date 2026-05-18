import { Container } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function Partners() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  const partners = [
    { name: 'Partner 1', logo: '🏢', color: 'from-blue-100 to-blue-50' },
    { name: 'Partner 2', logo: '🏭', color: 'from-purple-100 to-purple-50' },
    { name: 'Partner 3', logo: '🏗️', color: 'from-green-100 to-green-50' },
    { name: 'Partner 4', logo: '🏛️', color: 'from-orange-100 to-orange-50' },
    { name: 'Partner 5', logo: '🏪', color: 'from-pink-100 to-pink-50' },
    { name: 'Partner 6', logo: '🏬', color: 'from-yellow-100 to-yellow-50' },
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  }

  return (
    <section id="partners" className="py-24 px-4 md:px-0 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <Container>
        <motion.div className="text-center mb-20" {...revealProps}>
          <motion.div
            className="inline-block text-sm font-medium text-primary-dark uppercase tracking-widest mb-6 px-4 py-2 bg-primary/10 rounded-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Partners & Collaborations
          </motion.div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-text leading-tight">
            Trusted by Industry Leaders
          </h2>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {partners.map((partner, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <div
                className={`bg-gradient-to-br ${partner.color} rounded-2xl p-12 flex items-center justify-center transition-all border border-white/50 group cursor-pointer h-48 partner-badge sr-3d`}
              >
                <div className="text-center">
                  <motion.div
                    className="text-6xl mb-4 group-hover:scale-125 transition-transform"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: idx * 0.2 }}
                  >
                    {partner.logo}
                  </motion.div>
                  <p className="font-serif font-semibold text-text group-hover:text-primary transition-colors">
                    {partner.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom text */}
        <motion.p
          className="text-center text-slate font-light mt-16 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          Working together to deliver excellence and innovation in the painting industry.
        </motion.p>
      </Container>
    </section>
  )
}

