import { Container } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function Founder() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  return (
    <section
      id="founder"
      className="py-20 px-4 md:px-0"
      style={{ background: 'linear-gradient(135deg, #FAFAF8 0%, #F4F4F2 100%)' }}
    >
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <motion.div
            className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-2xl founder-img-wrap"
          >
            <div className="w-full h-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
              <span className="text-white text-lg font-serif">Founder Image</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div className="space-y-6" {...revealProps}>
            <div className="text-sm font-medium text-primary-dark uppercase tracking-wide">
              Leadership
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-text">
              Mrs. Faith Ametorgoh
            </h2>
            <p className="text-sm uppercase tracking-widest text-primary font-semibold">
              Founder & Managing Director
            </p>
            <p className="text-lg text-slate font-light leading-relaxed">
              With over a decade of experience in the painting and construction industry,
              Mrs. Faith Ametorgoh founded Ambiance Vista with a vision to transform the
              standard of painting services in Ghana. Her commitment to quality, structure,
              and client satisfaction has made Ambiance Vista the trusted partner for
              discerning clients across the country.
            </p>
            <div className="pt-6 border-t border-grey">
              <p className="text-sm text-slate italic">
                "Excellence is not just about the final coat of paint. It's about understanding
                the client's vision, preparing properly, and executing with precision."
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
