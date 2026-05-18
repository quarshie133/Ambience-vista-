import { Container, Button } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function CTA() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  return (
    <section id="cta" className="py-24 px-4 md:px-0 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute -top-40 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 left-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl" />

      <Container>
        <motion.div
          className="relative bg-gradient-to-r from-primary via-primary-dark to-primary-light rounded-3xl overflow-hidden shadow-2xl"
          {...revealProps}
        >
          {/* Animated background */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />

          <div className="relative z-10 p-12 md:p-20 text-center">
            <motion.h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Ready to Elevate Your Space?
            </motion.h2>

            <motion.p
              className="text-lg text-white/90 font-light mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Let's discuss your painting project and how we can deliver exceptional
              results with our structured approach and professional expertise.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary hover:bg-grey shadow-lg hover:shadow-xl"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Get a Free Quote
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white/10"
                >
                  Learn More
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

