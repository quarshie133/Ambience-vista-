import { Container } from './shared'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../hooks'
import { useState } from 'react'

export default function Gallery() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })
  const [activeFilter, setActiveFilter] = useState('all')

  const galleryItems = [
    { id: 1, category: 'residential', title: 'Modern Home Interior', color: 'from-orange-400 to-red-500' },
    { id: 2, category: 'commercial', title: 'Office Space Renovation', color: 'from-blue-400 to-indigo-500' },
    { id: 3, category: 'residential', title: 'Bedroom Transformation', color: 'from-pink-400 to-rose-500' },
    { id: 4, category: 'commercial', title: 'Retail Store Makeover', color: 'from-purple-400 to-blue-500' },
    { id: 5, category: 'residential', title: 'Living Room Refresh', color: 'from-green-400 to-emerald-500' },
    { id: 6, category: 'industrial', title: 'Industrial Facility Coating', color: 'from-gray-400 to-slate-600' },
  ]

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Industrial', value: 'industrial' },
  ]

  const filtered =
    activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter)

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
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.8 },
  }

  return (
    <section id="gallery" className="py-24 px-4 md:px-0 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <Container>
        <motion.div className="text-center mb-20" {...revealProps}>
          <motion.div
            className="inline-block text-sm font-medium text-primary-dark uppercase tracking-widest mb-6 px-4 py-2 bg-primary/10 rounded-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Work in Practice
          </motion.div>

          <h2 className="font-serif text-5xl md:text-6xl font-bold text-text mb-6 leading-tight">
            Project Highlights
          </h2>

          <p className="text-lg text-slate font-light max-w-3xl mx-auto leading-relaxed">
            A look at the care, precision, and professionalism that defines every
            Ambiance Vista engagement.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${activeFilter === filter.value
                  ? 'bg-primary text-white shadow-lg scale-105'
                  : 'bg-grey text-text hover:bg-white border border-grey hover:border-primary'
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={activeFilter}
        >
          <AnimatePresence mode="wait">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                layout
                className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer gallery-item sr-3d"
              >
                {/* Image with gradient placeholder */}
                <motion.div
                  className={`w-full h-full bg-gradient-to-br ${item.color} flex items-center justify-center relative`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <span className="text-white font-serif text-lg text-center px-4">{item.title}</span>
                </motion.div>

                {/* Overlay with glassmorphism effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-end justify-end p-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.div
                    className="text-white text-right"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h3 className="font-serif text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-white/80 capitalize font-medium">{item.category}</p>
                  </motion.div>
                </motion.div>

                {/* Decorative badge */}
                <motion.div
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:bg-primary transition-colors"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-sm font-bold text-primary group-hover:text-white">→</span>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  )
}

