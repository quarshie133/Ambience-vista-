import { Container } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'

export default function Process() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })

  const steps = [
    {
      number: '01',
      title: 'Site Assessment',
      description: 'We conduct a thorough evaluation of your space, surfaces, and requirements.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      number: '02',
      title: 'Planning & Design',
      description: 'Detailed project planning with material selection and timeline establishment.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      number: '03',
      title: 'Preparation',
      description: 'Expert surface preparation including cleaning, repair, and priming.',
      color: 'from-pink-500 to-pink-600',
    },
    {
      number: '04',
      title: 'Execution',
      description: 'Professional painting application following quality standards and best practices.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      number: '05',
      title: 'Quality Check',
      description: 'Comprehensive inspection to ensure all work meets our quality standards.',
      color: 'from-green-500 to-green-600',
    },
    {
      number: '06',
      title: 'Final Handover',
      description: 'Project completion with client walkthrough and satisfaction confirmation.',
      color: 'from-teal-500 to-teal-600',
    },
  ]

  return (
    <section
      id="process"
      className="py-24 px-4 md:px-0 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1E1E1E 0%, #2A2A2A 50%, #1F1F1F 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <Container>
        <motion.div className="text-center mb-20" {...revealProps}>
          <motion.div
            className="inline-block text-sm font-medium text-primary-light uppercase tracking-widest mb-6 px-4 py-2 bg-primary/20 rounded-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Quality Process
          </motion.div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            A Structured Path to Every Great Finish
          </h2>

          <p className="text-lg text-slate font-light max-w-3xl mx-auto leading-relaxed">
            We follow a structured process to ensure consistency, quality, and better
            outcomes on every project.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary via-primary-light to-primary-dark"
            style={{ top: '60px', height: 'calc(100% - 60px)' }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            viewport={{ once: true }}
            origin="top"
          />

          {/* Steps */}
          <div className="space-y-12 md:space-y-16">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`flex gap-8 items-start process-step sr-3d ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className="flex-1 md:max-w-xs">
                  <motion.div
                    className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 backdrop-blur border border-white/10 hover:border-primary/50 transition-colors"
                    whileHover={{ translateY: -5 }}
                  >
                    <h3 className="font-serif text-xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate font-light text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                {/* Animated dot */}
                <div className="hidden md:flex justify-center">
                  <motion.div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-serif font-bold text-lg shadow-2xl relative`}
                    whileHover={{ scale: 1.2 }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: idx * 0.1 + 0.3, type: 'spring' }}
                    viewport={{ once: true }}
                  >
                    {step.number}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-white"
                      animate={{ scale: [1, 1.3], opacity: [1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                    />
                  </motion.div>
                </div>

                {/* Empty Space */}
                <div className="flex-1 md:max-w-xs hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

