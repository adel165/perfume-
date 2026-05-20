import { motion } from 'framer-motion'

const fadeUp = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false },
  transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
}

export function Overlay() {
  return (
    <div className="w-full pointer-events-none">
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          {...fadeUp}
          className="text-center"
        >
          <h1 className="text-7xl md:text-9xl font-thin text-white tracking-[0.12em] mb-6">
            L'ESSENCE
          </h1>
          <p className="text-white/40 text-sm md:text-base tracking-[0.5em] uppercase">
            Luxury Perfume Collection
          </p>
        </motion.div>
      </section>

      {/* Ingredients Section */}
      <section className="h-screen flex items-center justify-center md:justify-end px-8 md:px-24">
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg text-center md:text-right"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6 tracking-wide">
            Notes of Distinction
          </h2>
          <p className="text-white/50 leading-relaxed text-sm md:text-base">
            A captivating symphony of rare oud wood, delicate mimosa,
            and warm amber musk. Each note carefully curated to create
            an unforgettable olfactory experience.
          </p>
        </motion.div>
      </section>

      {/* Detail / CTA Section */}
      <section className="h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-8">
            Experience the fragrance
          </p>
          <button className="pointer-events-auto px-10 py-4 border border-white/20 text-white/80 text-sm tracking-[0.25em] uppercase bg-transparent hover:bg-white hover:text-black transition-all duration-700 ease-out cursor-pointer">
            Discover Collection
          </button>
        </motion.div>
      </section>
    </div>
  )
}
