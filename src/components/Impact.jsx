import { Container } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function Impact() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  const impacts = [
    {
      title: 'Industry Standards',
      description:
        'Setting new benchmarks for painting quality and professionalism across Ghana.',
    },
    {
      title: 'Community Development',
      description:
        'Contributing to employment, skill development, and local community growth.',
    },
    {
      title: 'Innovation & Training',
      description:
        'Investing in training programs and introducing modern techniques to the industry.',
    },
    {
      title: 'Sustainable Practices',
      description:
        'Promoting eco-friendly materials and environmentally responsible painting methods.',
    },
  ]

  return (
    <section id="impact" className="py-20 px-4 md:px-0 bg-white">
      <Container>
        <motion.div className="text-center mb-16" {...revealProps}>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-text mb-2">
            Impact & Industry Contribution
          </h2>
          <h3 className="font-serif text-xl md:text-2xl text-slate mb-6">
            Beyond the Project. Building the Industry.
          </h3>
          <p className="text-lg text-slate font-light max-w-3xl mx-auto">
            Beyond our project work, we are committed to contributing to the growth and
            development of the painting and built environment industry.
          </p>
        </motion.div>

        {/* Impact Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {impacts.map((impact, idx) => (
            <motion.div
              key={idx}
              className="flex gap-6 p-6 bg-cream rounded-lg hover:shadow-md transition-shadow initiative sr-3d"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-white font-serif text-xl font-bold">{idx + 1}</span>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-text mb-2">
                  {impact.title}
                </h3>
                <p className="text-slate font-light">{impact.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
