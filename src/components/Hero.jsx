import { Container, Button } from './shared'
import { useScrollReveal } from '../hooks'
import { motion } from 'framer-motion'

export default function Hero() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-24 pb-12 px-4 md:px-0 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FAFAF8 0%, #F4F4F2 50%, #E8E8E6 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-light/5 rounded-full blur-3xl -z-10" />

      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <motion.div className="space-y-6 sr-left" {...revealProps}>
            <motion.div
              className="text-sm font-medium text-primary-dark uppercase tracking-widest inline-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                Premier Ghanaian Painting Company
              </span>
            </motion.div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight">
              We Help Clients Achieve Better Painting Outcomes Through{' '}
              <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                Structure, Supervision
              </span>{' '}
              &{' '}
              <span className="bg-gradient-to-r from-primary-dark to-primary bg-clip-text text-transparent">
                Quality Control
              </span>
            </h1>

            <p className="text-lg text-slate font-light leading-relaxed max-w-lg">
              We don't just paint — we guide clients on what to use, how much to use,
              and how to achieve better results.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="shadow-lg hover:shadow-xl"
              >
                Request a Site Assessment
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                View Our Services
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Image with 3D effect */}
          <motion.div
            className="relative h-96 md:h-full sr-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* Decorative background shapes */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-3xl blur-2xl" />
            <div className="absolute bottom-10 right-20 w-48 h-48 bg-primary-light/20 rounded-3xl blur-2xl" />

            {/* Main image container */}
            <div
              className="relative h-full rounded-3xl overflow-hidden shadow-2xl hero-img-wrap"
            >
              <div
                className="w-full h-full bg-gradient-to-br from-primary via-primary-light to-primary-dark flex items-center justify-center relative"
                style={{
                  boxShadow:
                    'inset 0 0 60px rgba(0, 0, 0, 0.1), 0 20px 60px rgba(212, 114, 74, 0.3)',
                }}
              >
                <motion.span
                  className="text-white text-lg font-serif"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Hero Image
                </motion.span>
              </div>
            </div>

            {/* Floating accent badge */}
            <motion.div
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-primary"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="text-center">
                <div className="text-2xl font-serif font-bold text-primary">10+</div>
                <div className="text-xs text-slate font-medium">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section >
  )
}

