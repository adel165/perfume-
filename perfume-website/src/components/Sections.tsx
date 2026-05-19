import { motion } from 'framer-motion'

const ease = [0.25, 0.1, 0.25, 1] as const

function SectionTag({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease }}
      className="text-[#D4AF37]/40 text-[10px] md:text-xs tracking-[0.4em] uppercase mb-3"
    >
      {children}
    </motion.p>
  )
}

function SectionTitle({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-80px' }}
      transition={{ duration: 1, delay, ease }}
      className="text-4xl md:text-5xl lg:text-6xl font-thin text-white tracking-wide"
    >
      {children}
    </motion.h2>
  )
}

function GlassCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-50px' }}
      transition={{ duration: 0.8, delay, ease }}
      className={`backdrop-blur-xl bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 md:p-8 hover:border-[#D4AF37]/20 transition-all duration-700 ${className}`}
    >
      {children}
    </motion.div>
  )
}

function StatCircle({ value, label, sub, delay = 0 }: { value: string; label: string; sub: string; delay?: number }) {
  return (
    <GlassCard delay={delay} className="text-center group">
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#8B6914]/10 flex items-center justify-center ring-1 ring-[#D4AF37]/20 group-hover:ring-[#D4AF37]/40 transition-all duration-700">
        <span className="text-[#D4AF37] text-2xl md:text-3xl font-light">{value}<span className="text-sm text-[#D4AF37]/60">%</span></span>
      </div>
      <p className="text-white/50 text-[10px] tracking-[0.3em] uppercase mb-1">{label}</p>
      <p className="text-white/80 text-sm font-medium leading-tight">{sub}</p>
    </GlassCard>
  )
}

function SpecRow({ label, value, sub, delay = 0 }: { label: string; value: string; sub: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: '-30px' }}
      transition={{ duration: 0.6, delay, ease }}
      className="flex items-center justify-between border-b border-white/[0.04] pb-4 group cursor-default"
    >
      <div>
        <p className="text-white/30 text-[10px] md:text-xs tracking-[0.2em] uppercase group-hover:text-[#D4AF37]/50 transition-colors duration-500">{label}</p>
        <p className="text-white/80 text-sm md:text-base mt-0.5">{value}</p>
      </div>
      <p className="text-white/20 text-[10px] md:text-xs italic text-right max-w-[200px] leading-relaxed">{sub}</p>
    </motion.div>
  )
}

function Badge({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease }}
      className="inline-block px-4 py-1.5 border border-[#D4AF37]/30 text-[#D4AF37]/60 text-[10px] md:text-xs tracking-[0.3em] uppercase rounded-full"
    >
      {children}
    </motion.span>
  )
}

export function Sections() {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 h-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease }}
          className="pointer-events-auto"
        >
          <span className="text-[#D4AF37]/70 text-sm tracking-[0.25em] uppercase font-light">L'Essence</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="hidden md:flex items-center gap-10 pointer-events-auto"
        >
          {['Collection', 'Heritage', 'Boutiques'].map((item) => (
            <button key={item} className="text-white/30 text-xs tracking-[0.2em] uppercase hover:text-[#D4AF37]/60 transition-all duration-500">
              {item}
            </button>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="pointer-events-auto"
        >
          <button className="text-white/40 hover:text-[#D4AF37]/70 transition-colors duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </button>
        </motion.div>
      </nav>

      {/* ====== SECTION 1: HERO ====== */}
      <section className="relative w-full h-screen snap-start flex items-center justify-center overflow-hidden">
        <div className="text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease }}
            className="text-[#D4AF37]/30 text-[10px] md:text-xs tracking-[0.4em] uppercase mb-4"
          >
            Maison de Luxe
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, delay: 0.1, ease }}
            className="text-6xl md:text-8xl lg:text-9xl font-thin text-white tracking-[0.06em] mb-4"
          >
            L'<span className="text-[#D4AF37]">ESSENCE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="text-white/20 text-[10px] md:text-sm tracking-[0.4em] uppercase mb-10"
          >
            Eau de Parfum Naturelle
          </motion.p>

          {/* Product Card - like Slam Dunk */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.5, ease }}
            className="backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 md:p-8 max-w-xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              {/* Price */}
              <div className="text-center sm:text-left min-w-[100px]">
                <p className="text-[#D4AF37] text-3xl md:text-4xl tracking-wider font-light">$285</p>
                <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase mt-1">100 ml · Limited Edition</p>
              </div>

              {/* Size Selector */}
              <div className="flex items-center gap-2">
                {['30ml', '50ml', '100ml'].map((size, i) => (
                  <button key={size} className={`px-3 py-1.5 text-[10px] md:text-xs tracking-[0.15em] uppercase border rounded-lg transition-all duration-500 ${
                    i === 2 ? 'border-[#D4AF37]/40 text-[#D4AF37]/80 bg-[#D4AF37]/[0.06]' : 'border-white/10 text-white/30 hover:border-white/30 hover:text-white/50'
                  }`}>
                    {size}
                  </button>
                ))}
              </div>

              {/* Add to Cart */}
              <button className="px-6 py-2.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]/80 text-xs tracking-[0.2em] uppercase rounded-lg hover:bg-[#D4AF37]/20 transition-all duration-700 font-medium">
                Add to Cart
              </button>
            </div>

            {/* Video Badge - matching reference */}
            <div className="mt-4 pt-4 border-t border-white/[0.04] flex items-center justify-center gap-4">
              <button className="flex items-center gap-2 text-white/20 hover:text-[#D4AF37]/40 transition-colors duration-500 text-[10px] tracking-[0.2em] uppercase">
                <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5 ml-0.5">
                    <path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                  </svg>
                </span>
                Promotion Video
              </button>
              <span className="text-white/[0.04]">|</span>
              <span className="text-white/20 text-[10px] tracking-[0.15em]">
                <span className="text-[#D4AF37]/40">4.9</span>/5.0 ★★★★★
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== SECTION 2: ELITE FRAGRANCE (Performance Metrics) ====== */}
      <section className="relative w-full h-screen snap-start flex items-center justify-center px-6">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-14">
            <SectionTag delay={0}>Scent Profile</SectionTag>
            <SectionTitle delay={0.1}>ELITE <span className="text-[#D4AF37]">FRAGRANCE</span></SectionTitle>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <StatCircle value="98" label="Freshness" sub="Premium Citrus Essence" delay={0.15} />
            <StatCircle value="0.4" label="Atomization" sub="Ultra-Fine Mist Technology" delay={0.25} />
            <StatCircle value="100" label="Longevity" sub="All-Day Signature Scent" delay={0.35} />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.6, ease }}
            className="text-white/20 text-xs text-center mt-8 max-w-xl mx-auto italic leading-relaxed"
          >
            Precision-crafted molecular architecture ensures optimal radiance, 
            dispersion, and endurance across every wearing.
          </motion.p>
        </div>
      </section>

      {/* ====== SECTION 3: TECHNICAL ANALYSIS (like reference AERODYNAMICS) ====== */}
      <section className="relative w-full h-screen snap-start flex items-center px-6 md:px-14">
        <div className="w-full">
          <SectionTag delay={0}>Olfactory Architecture</SectionTag>
          <SectionTitle delay={0.1}>MOLECULAR <span className="text-[#D4AF37]">COMPOSITION</span></SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
            {/* Left: Ratings */}
            <div className="space-y-4">
              {[
                { label: 'Top Notes', value: '9.2', sub: 'Bergamot · Grapefruit · Neroli', pct: '92' },
                { label: 'Heart', value: '8.7', sub: 'Lavender · Sage · Iris', pct: '87' },
                { label: 'Base', value: '9.8', sub: 'Amber · Cedarwood · Musk', pct: '98' },
                { label: 'Harmony', value: '9.5', sub: 'Overall Balance Score', pct: '95' },
              ].map((item, i) => (
                <GlassCard key={item.label} delay={0.15 + i * 0.08}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase">{item.label}</p>
                      <p className="text-white/80 text-sm mt-0.5">{item.sub}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[#D4AF37] text-xl md:text-2xl font-light">{item.value}</span>
                      <span className="text-white/20 text-xs">/10</span>
                    </div>
                  </div>
                  <div className="mt-3 w-full h-0.5 bg-white/[0.04] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: false }}
                      transition={{ duration: 1.5, delay: 0.4 + i * 0.1, ease }}
                      className="h-full bg-gradient-to-r from-[#8B6914]/40 to-[#D4AF37]/60 rounded-full"
                    />
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* Right: Angular Data like reference (AZIMUTH / ELEVATION) */}
            <div className="space-y-4">
              <GlassCard delay={0.3}>
                <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mb-3">Atomization Specs</p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Particle Size', value: '0.4mm', sub: 'Ultra-fine mist' },
                    { label: 'Coverage Arc', value: '45.2°', sub: 'Azimuth dispersion' },
                    { label: 'Spray Elevation', value: '12.8°', sub: 'Optimal angle' },
                    { label: 'Viscosity', value: '2.8cP', sub: 'Flow resistance' },
                  ].map((spec) => (
                    <div key={spec.label} className="border border-white/[0.04] rounded-xl p-4 text-center hover:border-[#D4AF37]/20 transition-all duration-500">
                      <p className="text-white/30 text-[9px] tracking-[0.2em] uppercase mb-1">{spec.label}</p>
                      <p className="text-[#D4AF37] text-lg md:text-xl font-light">{spec.value}</p>
                      <p className="text-white/20 text-[10px] italic mt-0.5">{spec.sub}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard delay={0.4}>
                <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mb-2">Molecular Stability</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  Proprietary encapsulation technology preserves molecular integrity 
                  from first spray to final impression. Cold-pressed extraction 
                  maintains 94% of volatile top-note compounds.
                </p>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* ====== SECTION 4: CRAFTSMANSHIP (like reference DETAILS) ====== */}
      <section className="relative w-full h-screen snap-start flex items-center px-6 md:px-14">
        <div className="w-full max-w-4xl">
          <SectionTag delay={0}>Artisan Craftsmanship</SectionTag>
          <SectionTitle delay={0.1}>METICULOUS <span className="text-[#D4AF37]">DESIGN</span></SectionTitle>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Specs */}
            <div className="space-y-5">
              <SpecRow label="Glass" value="French Crystal" sub="2.4mm thickness · Hand-polished" delay={0.15} />
              <SpecRow label="Closure" value="Gold-Plated Alloy" sub="Magnetic seal · 24K gold finish" delay={0.2} />
              <SpecRow label="Weight" value="285 grams" sub="Precision balanced · Ergonomic form" delay={0.25} />
              <SpecRow label="Cork" value="Natural Amber" sub="Hand-carved · Sustainable source" delay={0.3} />
            </div>

            {/* Detail Cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Micro-Texture', value: '0.02μm', sub: 'Surface Finish' },
                { label: 'Channel Depth', value: '0.8mm', sub: 'Glass Thickness' },
                { label: 'Cap Weight', value: '12.4g', sub: 'Gold Alloy Mass' },
                { label: 'Seal Rating', value: 'IPX7', sub: 'Airtight Protection' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-30px' }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.06, ease }}
                  className="backdrop-blur-xl bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center hover:border-[#D4AF37]/20 transition-all duration-500"
                >
                  <p className="text-white/30 text-[9px] tracking-[0.2em] uppercase mb-1">{item.label}</p>
                  <p className="text-[#D4AF37] text-lg md:text-xl font-light">{item.value}</p>
                  <p className="text-white/20 text-[10px] italic">{item.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====== SECTION 5: LIMITED EDITION ====== */}
      <section className="relative w-full h-screen snap-start flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 1.5, ease }}
          >
            <Badge delay={0.1}>Limited Edition · 2026</Badge>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="text-5xl md:text-7xl lg:text-8xl font-thin text-white tracking-wide mt-6 mb-4"
            >
              THE <span className="text-[#D4AF37]">SIGNATURE</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="text-white/30 text-sm leading-relaxed mb-12 max-w-md mx-auto"
            >
              A masterpiece of olfactory art. Each bottle is individually numbered 
              and presented in a handcrafted chest of European walnut.
            </motion.p>

            {/* Rank and Certification Badges - like reference */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-md mx-auto">
              <GlassCard delay={0.5} className="text-center">
                <Badge delay={0}>RANK 01</Badge>
                <p className="text-white/70 text-sm mt-2 font-medium">Elite Tier</p>
                <p className="text-white/20 text-[10px] mt-1 italic">Highest quality rating</p>
              </GlassCard>
              <GlassCard delay={0.6} className="text-center">
                <Badge delay={0}>CERTIFIED</Badge>
                <p className="text-white/70 text-sm mt-2 font-medium">Gold Standard</p>
                <p className="text-white/20 text-[10px] mt-1 italic">IFRA & EU compliance</p>
              </GlassCard>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.8, ease }}
              className="px-10 py-3.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]/80 text-sm tracking-[0.25em] uppercase rounded-lg hover:bg-[#D4AF37]/20 transition-all duration-700 font-medium"
            >
              Discover the Collection
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ====== SECTION 6: FOOTER / CTA ====== */}
      <section className="relative w-full h-screen snap-start flex items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 1.5, ease }}
          >
            <SectionTag delay={0}>Next Level Luxury</SectionTag>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.2, ease }}
              className="text-4xl md:text-6xl font-thin text-white tracking-wide mb-2"
            >
              DEFY <span className="text-[#D4AF37]">ORDINARY</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.4, ease }}
              className="text-white/20 text-xs tracking-[0.3em] uppercase mt-1 mb-10"
            >
              Official Store · Global Shipping
            </motion.p>

            {/* Social Links + Secure Checkout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="flex items-center justify-center gap-6 mb-8"
            >
              {[
                { name: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
                { name: 'Twitter', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
                { name: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
              ].map((social) => (
                <button key={social.name} className="text-white/20 hover:text-[#D4AF37]/50 transition-all duration-500" title={social.name}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d={social.path} />
                  </svg>
                </button>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.7, ease }}
              className="flex items-center justify-center gap-2 mb-8"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#D4AF37]/30">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              <span className="text-white/20 text-[10px] tracking-[0.2em] uppercase">Secure Checkout · Encrypted Payment</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#D4AF37]/30">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.9, ease }}
              className="px-10 py-3.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]/80 text-sm tracking-[0.25em] uppercase rounded-lg hover:bg-[#D4AF37]/20 transition-all duration-700 font-medium"
            >
              Shop Collection
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: '-100px' }}
            transition={{ duration: 1.5, delay: 1.2, ease }}
            className="absolute bottom-8 left-0 right-0 text-white/[0.03] text-[10px] tracking-[0.2em] text-center"
          >
            © 2026 MAISON DE LUXE. ENGINEERED FOR EXCELLENCE.
          </motion.p>
        </div>
      </section>
    </>
  )
}
