import { Container, Card } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function Services() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  const services = [
    {
      title: 'Residential Painting',
      description:
        'Transform your home with premium interior and exterior painting services designed for lasting beauty.',
      icon: '🏠',
      gradient: 'from-blue-100 to-blue-50',
    },
    {
      title: 'Commercial Painting',
      description:
        'Professional painting solutions for offices, retail spaces, and commercial establishments.',
      icon: '🏢',
      gradient: 'from-purple-100 to-purple-50',
    },
    {
      title: 'Industrial Coatings',
      description:
        'Specialized protective coatings for industrial facilities ensuring durability and performance.',
      icon: '🏭',
      gradient: 'from-orange-100 to-orange-50',
    },
    {
      title: 'Surface Preparation',
      description:
        'Expert preparation services including cleaning, repair, and priming for optimal paint adhesion.',
      icon: '🛠️',
      gradient: 'from-green-100 to-green-50',
    },
    {
      title: 'Specialty Finishes',
      description:
        'Custom finishes including textured, metallic, and decorative surfaces tailored to your vision.',
      icon: '✨',
      gradient: 'from-pink-100 to-pink-50',
    },
    {
      title: 'Maintenance Services',
      description:
        'Regular maintenance and touch-up services to keep your surfaces looking fresh and protected.',
      icon: '🔧',
      gradient: 'from-teal-100 to-teal-50',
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
    <section id="services" className="py-24 px-4 md:px-0 bg-cream relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-light/5 rounded-full blur-3xl" />

      <Container>
        <motion.div className="text-center mb-20" {...revealProps}>
          <motion.div
            className="inline-block text-sm font-medium text-primary-dark uppercase tracking-widest mb-6 px-4 py-2 bg-primary/10 rounded-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-text mb-6 leading-tight">
            Structured Painting Solutions
          </h2>

          <p className="text-lg text-slate font-light max-w-3xl mx-auto leading-relaxed">
            We provide structured painting solutions designed to improve outcomes, reduce
            uncertainty, and deliver quality finishes through proper planning, preparation,
            and execution.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <motion.div
                className={`bg-gradient-to-br ${service.gradient} rounded-2xl p-8 h-full border border-white/50 cursor-pointer relative overflow-hidden group service-card sr-3d`}
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity translate-x-full group-hover:translate-x-0 duration-1000" />

                <div className="relative z-10 space-y-4">
                  <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                    {service.icon}
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-text group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate font-light leading-relaxed">{service.description}</p>

                  <motion.div
                    className="flex items-center gap-2 text-primary font-medium pt-4"
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <span>Learn More</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

