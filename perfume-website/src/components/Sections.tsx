import { useEffect, useRef, useState } from 'react'
import { audio } from '../hooks/audio'

function SectionTag({ children, className = '', delay = '' }: { children: React.ReactNode; delay?: string; className?: string }) {
  return (
    <p className={`animate-item animate-slide-up ${delay} text-white/50 text-[10px] md:text-xs font-sans tracking-[0.3em] uppercase mb-3 ${className}`}>
      {children}
    </p>
  )
}

function SectionTitle({ children, className = '', delay = '' }: { children: React.ReactNode; delay?: string; className?: string }) {
  return (
    <h2 className={`animate-item animate-slide-up ${delay} text-5xl md:text-7xl lg:text-8xl font-normal text-white tracking-tight leading-[0.95] uppercase ${className}`}>
      {children}
    </h2>
  )
}

function GlassCard({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  return (
    <div className={`animate-item animate-scale-up ${delay} backdrop-blur-2xl bg-white/[0.02] border border-white/[0.06] rounded-xl p-6 md:p-8 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-[0_0_50px_rgba(255,255,255,0.02)] transition-all duration-700 pointer-events-auto ${className}`}>
      {children}
    </div>
  )
}

function StatCircle({ value, label, sub, delay = '' }: { value: string; label: string; sub: string; delay?: string }) {
  return (
    <GlassCard delay={delay} className="text-left group flex items-center gap-5 border border-white/[0.04]">
      <div className="w-14 h-14 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-all duration-700 shrink-0">
        <span className="text-white text-lg font-normal">{value}</span>
      </div>
      <div>
        <p className="text-white/40 text-[9px] tracking-[0.25em] uppercase mb-0.5">{label}</p>
        <p className="text-white/80 text-sm font-light leading-tight">{sub}</p>
      </div>
    </GlassCard>
  )
}

function SpecRow({ label, value, sub, delay = '', align = 'left' }: { label: string; value: string; sub: string; delay?: string; align?: 'left' | 'right' }) {
  const isRight = align === 'right'
  return (
    <div className={`animate-item animate-slide-up ${delay} border-b border-white/[0.05] pb-4 group cursor-default pointer-events-auto ${isRight ? 'text-right' : 'text-left'}`}>
      <p className="text-white/40 text-[9px] tracking-[0.25em] uppercase group-hover:text-white transition-colors duration-500">{label}</p>
      <p className="text-white text-sm md:text-base font-light mt-1.5 leading-tight">{value}</p>
      <p className="text-white/20 text-[11px] md:text-xs font-light mt-1 leading-normal">{sub}</p>
    </div>
  )
}

function Badge({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  return (
    <span className={`animate-item animate-scale-up ${delay} inline-block px-4 py-1.5 border border-white/15 text-white/80 text-[10px] tracking-[0.3em] uppercase rounded-full bg-white/[0.02] ${className}`}>
      {children}
    </span>
  )
}

export function Sections({ scrollRef }: { scrollRef: React.RefObject<HTMLDivElement | null> }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMuted, setIsMuted] = useState(true)

  // Shopping Cart States
  const [cartOpen, setCartOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [ordered, setOrdered] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState<'idle' | 'allocating' | 'routing' | 'registering' | 'secured'>('idle')
  const [serialNum, setSerialNum] = useState<number | null>(null)

  useEffect(() => {
    setIsMuted(audio.getMuteState())
  }, [])

  const handleToggleMute = () => {
    const active = audio.toggleAmbient()
    setIsMuted(!active)
  }

  const scrollToSection = (index: number) => {
    audio.playSnap()
    if (scrollRef && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: window.innerHeight * index,
        behavior: 'smooth'
      })
    }
  }

  const handleAcquire = () => {
    audio.playSnap()
    setCartOpen(true)
    // If completed order, let's reset to allow buying again
    if (ordered) {
      setOrdered(false)
      setCheckoutStep('idle')
      setQuantity(1)
    }
  }

  const handleCheckout = () => {
    audio.playSnap()
    setCheckoutStep('allocating')
    
    // Step 1: Allocating
    setTimeout(() => {
      audio.playClick()
      setCheckoutStep('routing')
      
      // Step 2: Routing
      setTimeout(() => {
        audio.playClick()
        setCheckoutStep('registering')
        
        // Step 3: Registering & Confirming
        setTimeout(() => {
          audio.playSnap()
          const randomNum = Math.floor(Math.random() * 499) + 1
          setSerialNum(randomNum)
          setCheckoutStep('secured')
          setOrdered(true)
        }, 1200)
      }, 1200)
    }, 1200)
  }

  const handleCloseCart = () => {
    audio.playClick()
    setCartOpen(false)
    // If secured, let's reset when closing
    if (ordered) {
      setTimeout(() => {
        setOrdered(false)
        setCheckoutStep('idle')
        setQuantity(1)
      }, 500)
    }
  }

  useEffect(() => {
    const observerOptions = {
      root: null,
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
        } else {
          entry.target.classList.remove('in-view')
        }
      })
    }, observerOptions)

    const animateElements = containerRef.current?.querySelectorAll('.animate-item')
    animateElements?.forEach((el) => observer.observe(el))

    return () => {
      animateElements?.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <div ref={containerRef} className="pointer-events-none">
      {/* Navigation */}
      <nav className="nav-main fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 h-24 pointer-events-none">
        <div 
          onClick={() => scrollToSection(0)}
          onMouseEnter={() => audio.playClick()}
          className="animate-item animate-fade pointer-events-auto cursor-pointer"
        >
          <span className="text-white text-base tracking-[0.3em] uppercase font-light transition-colors duration-500">L'Ambre Rouge</span>
        </div>
        <div className="animate-item animate-fade delay-100 hidden md:flex items-center gap-10 pointer-events-auto">
          {[
            { label: 'The Alchemy', index: 1 },
            { label: 'Symphony', index: 2 },
            { label: 'Architecture', index: 3 }
          ].map((item) => (
            <button 
              key={item.label} 
              onClick={() => scrollToSection(item.index)}
              onMouseEnter={() => audio.playClick()}
              className="relative text-white/50 text-[10px] tracking-[0.25em] uppercase hover:text-white transition-colors duration-500 cursor-pointer font-light py-2 group"
            >
              {item.label}
              {/* Premium center-expanding luxury white underline */}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </button>
          ))}
          {/* Glowing luxury pill button for Private Reserve */}
          <button
            onClick={() => scrollToSection(4)}
            onMouseEnter={() => audio.playClick()}
            className="px-5 py-2.5 border border-white/30 rounded-full text-white bg-white/[0.02] hover:bg-white hover:text-black hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all duration-500 text-[9px] tracking-[0.25em] uppercase font-semibold cursor-pointer pointer-events-auto"
          >
            Private Reserve
          </button>
        </div>
        <div className="animate-item animate-fade delay-200 pointer-events-auto flex items-center gap-6">
          <button 
            onClick={handleToggleMute}
            onMouseEnter={() => audio.playClick()}
            className="text-white/40 hover:text-white transition-all duration-500 cursor-pointer flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase font-light"
            title={isMuted ? "Unmute Ambient soundscape" : "Mute soundscape"}
          >
            {isMuted ? (
              <>
                <span>Sound Off</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6L4.5 9H1.5v6h3l4.5 3.75V5.25z" />
                </svg>
              </>
            ) : (
              <>
                <span className="text-white font-medium">Sound On</span>
                <div className="flex items-end gap-[2px] h-3 w-4">
                  <span className="w-[2px] bg-white rounded-full animate-[soundbar_0.8s_ease-in-out_infinite_alternate]" style={{ height: '30%' }} />
                  <span className="w-[2px] bg-white rounded-full animate-[soundbar_0.6s_ease-in-out_infinite_alternate]" style={{ height: '90%' }} />
                  <span className="w-[2px] bg-white rounded-full animate-[soundbar_0.9s_ease-in-out_infinite_alternate]" style={{ height: '50%' }} />
                  <span className="w-[2px] bg-white rounded-full animate-[soundbar_0.7s_ease-in-out_infinite_alternate]" style={{ height: '75%' }} />
                </div>
              </>
            )}
          </button>

          {/* Luxury Shopping Bag */}
          <button 
            onClick={handleAcquire}
            onMouseEnter={() => audio.playClick()}
            className="text-white/40 hover:text-white transition-all duration-500 cursor-pointer relative"
            title="Secured Basket"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.119-1.243l1.263-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            <span className="absolute -top-1.5 -right-1.5 bg-white text-black text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#050304] shadow-[0_0_8px_rgba(255,255,255,0.25)]">
              {quantity}
            </span>
          </button>

          <button 
            onMouseEnter={() => audio.playClick()}
            className="text-white/40 hover:text-white transition-all duration-500 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* ====== SECTION 1: HERO (L'AMBRE ROUGE) ====== */}
      <section className="section-1 section-hero relative w-full h-screen snap-start snap-always flex items-center justify-center overflow-hidden pointer-events-none">
        
        {/* CENTER MONOLITHIC TEXT - Pinned exactly to dead center, z-index -1 to be behind the 3D bottle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120vw] text-center z-0 flex flex-col items-center justify-center">
          <h1 className="animate-item animate-scale-up delay-100 text-[18vw] md:text-[14vw] lg:text-[14rem] font-bold text-white tracking-tighter uppercase luxury-text-glow leading-[0.75] whitespace-nowrap">
            L'AMBRE <span className="text-white/40">ROUGE</span>
          </h1>
        </div>

        {/* TOP LEFT METADATA */}
        <div className="absolute top-[18vh] left-6 md:left-14 lg:left-24 text-left hidden md:block z-10 pointer-events-auto">
           <p className="animate-item animate-slide-left text-white/40 text-[10px] tracking-[0.4em] uppercase mb-1">
             Maison de Haute Parfumerie
           </p>
           <p className="animate-item animate-slide-left delay-100 text-white text-sm font-light italic">
             Paris, France
           </p>
        </div>

        {/* BOTTOM METADATA & CTA */}
        <div className="absolute bottom-8 md:bottom-12 left-6 right-6 md:left-14 md:right-14 lg:left-24 lg:right-24 flex flex-col md:flex-row items-center justify-between pointer-events-auto z-10 gap-6 md:gap-0">
           
           {/* Bottom Left Specs */}
           <div className="animate-item animate-slide-right delay-200 text-left w-full md:w-1/3 hidden md:block">
             <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase leading-relaxed font-bold">
               Size: <span className="text-white">100ML</span> • Official
             </p>
             <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase leading-relaxed mt-1">
               Eau de Parfum Absolue
             </p>
           </div>
           
           {/* Center CTA (Slam Dunk style) */}
           <div className="animate-item animate-scale-up delay-300 flex flex-col items-center w-full md:w-1/3">
             <p className="text-white text-3xl md:text-4xl font-light mb-4 md:hidden">$320</p>
             <button 
               onMouseEnter={() => audio.playClick()}
               onClick={handleAcquire}
               className="w-full md:w-auto min-w-[200px] px-10 py-5 bg-white text-black text-[12px] tracking-[0.3em] uppercase hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-500 font-bold cursor-pointer flex items-center justify-center"
             >
               Add to Cart
             </button>
           </div>

           {/* Bottom Right Arrow placeholders (Slam Dunk style) */}
           <div className="animate-item animate-slide-left delay-200 text-right w-full md:w-1/3 hidden md:flex justify-end gap-3">
             <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer" onClick={() => scrollToSection(1)}>
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
               </svg>
             </div>
             <p className="text-white text-3xl font-light ml-6">$320</p>
           </div>

        </div>
      </section>

      {/* ====== SECTION 2: ELITE FRAGRANCE (BOTTLE SHIFTS RIGHT) ====== */}
      <section className="section-2 section-fragrance relative w-full h-screen snap-start snap-always flex items-center px-6 md:px-14 lg:px-24 pointer-events-none">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column: Premium copy and stats */}
          <div className="md:col-span-6 lg:col-span-5 text-left space-y-6 pointer-events-auto">
            <div>
              <SectionTag delay="delay-100">The Olfactory Alchemy</SectionTag>
              <SectionTitle delay="delay-200">RED <span className="text-white/40">ALCHEMY</span></SectionTitle>
            </div>

            <p className="animate-item animate-slide-up delay-300 text-white/50 text-sm leading-relaxed font-light">
              An uncompromising marriage of forbidden velvet crimson rose, scorched amber resins, and obsidian incense. L'Ambre Rouge is a masterpiece of sensory alchemy, forging an intoxicating encounter between dark animalic heat and sharp golden light. Designed for those who command presence.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2">
              <StatCircle value="94%" label="Damask Rose" sub="Turkish dark rose absolute cold extraction" delay="delay-400" />
              <StatCircle value="12h" label="Sillage Limit" sub="Velvet crimson infinite performance release" delay="delay-500" />
              <StatCircle value="24k" label="Liquid Gold" sub="Infused with rare cognac-amber resin absolute" delay="delay-600" />
            </div>
          </div>

          {/* Right Column: Empty space on desktop for the 3D bottle */}
          <div className="hidden md:block md:col-span-6 lg:col-span-7 h-10" />
        </div>
      </section>

      {/* ====== SECTION 3: MOLECULAR COMPOSITION (BOTTLE SHIFTS LEFT) ====== */}
      <section className="section-2 section-composition relative w-full h-screen snap-start snap-always flex items-center px-6 md:px-14 lg:px-24 pointer-events-none">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column: Empty space on desktop for the 3D bottle */}
          <div className="hidden md:block md:col-span-6 lg:col-span-7 h-10" />

          {/* Right Column: Molecular analysis and layers */}
          <div className="md:col-span-6 lg:col-span-5 text-left space-y-6 pointer-events-auto">
            <div>
              <SectionTag delay="delay-100">Olfactory Architecture</SectionTag>
              <SectionTitle delay="delay-200">THE NOBLE <span className="text-white/40">SYMPHONY</span></SectionTitle>
            </div>

            <p className="animate-item animate-slide-up delay-300 text-white/50 text-sm leading-relaxed font-light">
              Every note in L'Ambre Rouge is selected to provoke. A shifting, fluid tripartite signature that opens with brilliant golden citrus and saffron, settling into a warm, smoldering velvet crimson trail of natural resins.
            </p>

            <div className="space-y-4 pt-2">
              {[
                { label: 'Top Notes · Prologue', value: 'Saffron & Crimson Berries', sub: 'Brilliant Golden Prologue', pct: '95' },
                { label: 'Heart Notes · Soul', value: 'Turkish Rose & Black Amber', sub: 'Rich Honeyed Heart Velvet', pct: '92' },
                { label: 'Base Notes · Anchor', value: 'Madagascar Vanilla & Mahogany Wood', sub: 'Warm Exotic Animalic Resin', pct: '98' },
              ].map((item, i) => (
                <GlassCard key={item.label} delay={i === 0 ? 'delay-200' : i === 1 ? 'delay-300' : 'delay-400'}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-[9px] tracking-[0.2em] uppercase">{item.label}</p>
                      <p className="text-white text-sm font-light mt-0.5">{item.value}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-white/20 text-xs italic font-extralight">{item.sub}</span>
                    </div>
                  </div>
                  <div className="mt-3 w-full h-[1px] bg-white/[0.04] rounded-full overflow-hidden">
                    <div className={`h-full bg-white rounded-full progress-bar-fill progress-bar-fill-${item.pct}`} />
                  </div>
                </GlassCard>
              ))}
            </div>

            <GlassCard delay="delay-500" className="border-l-2 border-l-white/30 bg-white/[0.005]">
              <p className="text-white/60 text-xs leading-relaxed font-light">
                <strong className="text-white font-normal">Crimson Fusion Extraction:</strong> By utilizing high-pressure cold extraction, we capture the raw, untamed essence of natural resins, preserving their dramatic complexity for an unparalleled luxury experience.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ====== SECTION 4: CRAFTSMANSHIP (BOTTLE IS CENTERED) ====== */}
      <section className="section-4 relative w-full h-screen snap-start snap-always flex items-center justify-center pointer-events-none overflow-hidden">
        
        {/* TOP TITLE - Pinned absolutely to the top center */}
        <div className="absolute top-[12vh] md:top-[15vh] left-0 w-full text-center px-4 z-10">
          <SectionTag delay="delay-100">Artisanal Engineering</SectionTag>
          <SectionTitle delay="delay-200" className="!text-5xl md:!text-7xl lg:!text-[9rem] tracking-tighter mt-2 w-full mx-auto leading-[0.85] uppercase">
            METICULOUS <span className="text-white/40 block md:inline md:ml-4">GEOMETRY</span>
          </SectionTitle>
        </div>

        {/* MOBILE STACK (Visible only on mobile) */}
        <div className="md:hidden flex flex-col justify-between w-full h-full pt-[35vh] pb-[8vh] px-6 z-10 pointer-events-auto">
          <div className="space-y-5 text-left">
            <SpecRow label="Glass Crucible" value="French Baccarat Crystal" sub="3.2mm structural base" delay="delay-250" />
            <SpecRow label="Solid Geometry" value="Polished Monolith Vessel" sub="Precisely weighted 320g" delay="delay-350" />
          </div>
          <div className="space-y-5 text-left">
            <SpecRow label="Magnetic Closure" value="Anodized Solid Cap" sub="Satisfying tactile snap" delay="delay-250" />
            <SpecRow label="Hermetic Core" value="IPX7 Vacuum Isolation" sub="Locks volatile absolute oils" delay="delay-350" />
          </div>
        </div>

        {/* DESKTOP LEFT COLUMN - Pinned absolutely to the bottom-left */}
        <div className="hidden md:block absolute bottom-[12vh] left-8 md:left-14 lg:left-24 w-[320px] lg:w-[420px] space-y-8 pointer-events-auto text-left z-10">
          <SpecRow label="Glass Crucible" value="French Baccarat Crystal" sub="3.2mm heavy-walled structural base" delay="delay-250" />
          <SpecRow label="Solid Geometry" value="Polished Monolith Vessel" sub="Precisely weighted 320g signature crystal" delay="delay-350" />
          <SpecRow label="Surface Tolerance" value="0.01μ Mirror Finish" sub="Flawless pristine prism refractions" delay="delay-450" />
        </div>

        {/* DESKTOP RIGHT COLUMN - Pinned absolutely to the bottom-right */}
        <div className="hidden md:block absolute bottom-[12vh] right-8 md:right-14 lg:right-24 w-[320px] lg:w-[420px] space-y-8 pointer-events-auto text-right z-10">
          <SpecRow label="Magnetic Closure" value="Anodized Solid Cap" sub="Magnetic lock with satisfying tactile snap" delay="delay-250" align="right" />
          <SpecRow label="Hermetic Core" value="IPX7 Vacuum Isolation" sub="Locks volatile absolute oils indefinitely" delay="delay-350" align="right" />
          <SpecRow label="Limited Rarity" value="Numbered Silver Collar" sub="Each vessel hand-engraved with serial number" delay="delay-450" align="right" />
        </div>
      </section>

      {/* ====== SECTION 5: SIGNATURE BOUTIQUE (BOTTLE SHIFTS LEFT) ====== */}
      <section className="section-2 section-signature relative w-full h-screen snap-start snap-always flex items-center px-6 md:px-14 lg:px-24 pointer-events-none">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column: Empty space on desktop for the 3D bottle */}
          <div className="hidden md:block md:col-span-6 lg:col-span-7 h-10" />

          {/* Right Column: Exclusive buy/discover copy */}
          <div className="md:col-span-6 lg:col-span-5 text-left space-y-6 pointer-events-auto">
            <div>
              <SectionTag delay="delay-100">The Ultimate Acquisition</SectionTag>
              <SectionTitle delay="delay-200">SECURE THE <span className="text-white/40">RESERVE</span></SectionTitle>
            </div>

            <p className="animate-item animate-slide-up delay-300 text-white/50 text-sm leading-relaxed font-light">
              Maison de Haute Parfumerie presents the private reserve. Each bottle is individually numbered, hand-engraved, and nested inside a custom lacquer chest lined with rich crimson velvet and solid brass fixtures. A monument of olfactory prestige.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <GlassCard className="text-center py-5 px-4" delay="delay-400">
                <Badge delay="delay-100" className="mx-auto block w-fit border-white/20 text-white/80 px-3 text-[8px] py-1">№ 001 - 500</Badge>
                <p className="text-white text-xs mt-3 font-light">Private Reserve Run</p>
                <p className="text-white/20 text-[9px] mt-1 uppercase tracking-widest font-extralight">Exclusive Collector Sillage</p>
              </GlassCard>
              <GlassCard className="text-center py-5 px-4" delay="delay-500">
                <Badge delay="delay-100" className="mx-auto block w-fit border-white/20 text-white/80 px-3 text-[8px] py-1">GRAND CRU</Badge>
                <p className="text-white text-xs mt-3 font-light">Gold Standard</p>
                <p className="text-white/20 text-[9px] mt-1 uppercase tracking-widest font-extralight">100% Natural Essential Oils</p>
              </GlassCard>
            </div>

            <div className="pt-2">
              <button 
                onMouseEnter={() => audio.playClick()}
                onClick={handleAcquire}
                className="animate-item animate-slide-up delay-600 w-full py-4 bg-white text-black text-[10px] tracking-[0.3em] uppercase rounded-lg border border-transparent hover:bg-transparent hover:text-white hover:border-white transition-all duration-700 font-bold cursor-pointer"
              >
                Acquire Signature Reserve
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====== SECTION 6: FOOTER (BOTTLE FLIES UP) ====== */}
      <section className="section-3 section-footer relative w-full h-screen snap-start snap-always flex items-center justify-center px-6 pointer-events-none">
        <div className="text-center w-full max-w-lg mx-auto space-y-8 pointer-events-auto">
          <div>
            <SectionTag delay="delay-100">Private Invitation</SectionTag>
            <h2 className="animate-item animate-slide-up delay-200 text-4xl md:text-5xl font-extralight text-white tracking-wide uppercase leading-tight">
              THE LEGACY <span className="text-white/40">BEGINS</span>
            </h2>
            <p className="animate-item animate-slide-up delay-300 text-white/30 text-xs tracking-wider mt-3 max-w-sm mx-auto leading-relaxed font-light">
              Enter the inner circle. Join our exclusive roster to receive private notifications on bespoke releases and limited-edition archive sales.
            </p>
          </div>

          {/* Luxury Newsletter Input */}
          <div className="animate-item animate-scale-up delay-400 max-w-md mx-auto flex items-center border border-white/10 rounded-full bg-white/[0.02] p-1.5 focus-within:border-white/40 focus-within:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-500">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL ADDRESS" 
              className="w-full bg-transparent border-none text-white text-[10px] tracking-widest pl-5 outline-none placeholder-white/20 uppercase font-light" 
            />
            <button 
              onMouseEnter={() => audio.playClick()}
              onClick={() => audio.playSnap()}
              className="px-6 py-3 bg-white text-black text-[9px] tracking-[0.2em] uppercase rounded-full hover:bg-transparent hover:text-white border border-transparent hover:border-white hover:scale-105 transition-all duration-500 font-bold cursor-pointer shrink-0"
            >
              Subscribe
            </button>
          </div>

          <div className="space-y-4">
            <div className="animate-item animate-scale-up delay-500 flex items-center justify-center gap-6">
              {[
                { name: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
                { name: 'Twitter', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
                { name: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
              ].map((social) => (
                <button 
                  key={social.name} 
                  onMouseEnter={() => audio.playClick()}
                  onClick={() => audio.playSnap()}
                  className="text-white/20 hover:text-white transition-all duration-500 cursor-pointer animate-item animate-scale-up" 
                  title={social.name}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d={social.path} />
                  </svg>
                </button>
              ))}
            </div>

            <div className="animate-item animate-slide-up delay-600 flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-white/35">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              <span className="text-white/25 text-[9px] tracking-[0.25em] uppercase font-light">Secure Checkout · Encrypted Solid Connection</span>
            </div>
          </div>

          <p className="absolute bottom-8 left-0 right-0 text-white/[0.04] text-[9px] tracking-[0.25em] text-center animate-item animate-fade delay-700 font-extralight uppercase">
            © 2026 MAISON DE LUXE · ENGINEERED FOR SENSORY EXCELLENCE
          </p>
        </div>
      </section>

      {/* ====== CART DRAWER & OVERLAY (PORTAL-STYLED IN-APP SYSTEM) ====== */}
      {/* Dark Blur Overlay Backdrop */}
      <div 
        onClick={handleCloseCart}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998] transition-opacity duration-700 pointer-events-auto ${
          cartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-out Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[460px] z-[9999] bg-[#050304]/95 backdrop-blur-3xl border-l border-white/[0.08] shadow-[0_0_80px_rgba(0,0,0,0.85)] flex flex-col transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Draw Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/[0.06]">
          <span className="text-white/80 text-xs tracking-[0.3em] uppercase font-light">Secured Acquisition</span>
          <button 
            onClick={handleCloseCart}
            onMouseEnter={() => audio.playClick()}
            className="text-white/40 hover:text-white text-[9px] tracking-[0.25em] uppercase transition-all duration-300 font-light"
          >
            [ Close ]
          </button>
        </div>

        {/* Dynamic Drawer Content */}
        {checkoutStep === 'idle' ? (
          /* CART ACTIVE VIEW */
          <div className="flex-1 flex flex-col justify-between p-6">
            <div className="space-y-6">
              {/* Product item block */}
              <div className="flex items-center gap-5 bg-white/[0.01] border border-white/[0.04] p-4 rounded-xl">
                {/* Simulated Glassmorphic Bottle Preview */}
                <div className="w-20 h-24 bg-gradient-to-t from-white/10 to-white/5 rounded-lg flex items-center justify-center border border-white/[0.05] relative shrink-0 overflow-hidden">
                  <div className="w-6 h-14 bg-gradient-to-t from-white/80 to-white/30 rounded-sm opacity-80 filter blur-[1px] relative shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-2 bg-white rounded-sm" />
                  </div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
                </div>
                
                {/* Details */}
                <div className="flex-1 text-left space-y-1">
                  <span className="text-white/30 text-[8px] tracking-[0.2em] uppercase font-light">Eau de Parfum Absolue</span>
                  <h4 className="text-white text-sm font-normal tracking-wide leading-tight">L'AMBRE ROUGE</h4>
                  <p className="text-white/60 text-[10px] italic font-cursive">100ml vessel · Imperial collar</p>
                  
                  {/* Quantity adjustment & price line */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-white/10 rounded-full bg-white/[0.02] p-0.5">
                      <button 
                        onClick={() => {
                          audio.playClick()
                          if (quantity > 1) setQuantity(quantity - 1)
                        }}
                        className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white text-xs"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-white text-[10px] font-medium">{quantity}</span>
                      <button 
                        onClick={() => {
                          audio.playClick()
                          if (quantity < 5) setQuantity(quantity + 1)
                        }}
                        className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white text-xs"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-white/80 text-xs font-light">${320 * quantity}</span>
                  </div>
                </div>
              </div>

              {/* Rarity and shipping banners */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.02] border border-white/15 rounded-lg text-left">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                  <span className="text-white/60 text-[9px] tracking-wider font-light">Rare specimen reservation guaranteed for 09:59 minutes.</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.02] border border-white/15 rounded-lg text-left">
                  <span className="text-white/80 text-[9px] tracking-wider font-light">★ Exclusive collection allocation: limited to 5 units per vessel.</span>
                </div>
              </div>
            </div>

            {/* Summation & Purchase */}
            <div className="space-y-4 pt-6 border-t border-white/[0.06]">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] tracking-wider text-white/40">
                  <span>SUBTOTAL</span>
                  <span>${320 * quantity}.00</span>
                </div>
                <div className="flex justify-between text-[10px] tracking-wider text-white/40">
                  <span>EXECUTIVE COURIER</span>
                  <span className="text-white">COMPLIMENTARY</span>
                </div>
                <div className="h-[1px] bg-white/[0.04] my-2" />
                <div className="flex justify-between items-baseline">
                  <span className="text-white text-[11px] tracking-[0.2em] font-light">TOTAL ACQUISITION</span>
                  <span className="text-white text-lg font-light">${320 * quantity}.00</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full py-4 bg-white text-black text-[10px] tracking-[0.3em] uppercase rounded-lg border border-transparent hover:bg-transparent hover:text-white hover:border-white transition-all duration-700 font-bold cursor-pointer"
              >
                PROCEED TO SECURED CHECKOUT
              </button>
              
              <p className="text-white/20 text-[8px] tracking-widest text-center uppercase font-extralight">
                🔐 256-BIT ENCRYPTED QUANTUM CRYPTOGRAPHY SECURED
              </p>
            </div>
          </div>
        ) : checkoutStep !== 'secured' ? (
          /* SIMULATED TRANSACTING PROCESS */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-8 select-none">
            {/* Pulsing secure graphic */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 border border-white/10 rounded-full animate-ping scale-95 opacity-25" />
              <div className="absolute inset-2 border border-white/20 rounded-full animate-pulse" />
              <div className="absolute inset-4 border border-white/5 rounded-full" />
              
              {/* Spinning status ring */}
              <div className="w-full h-full border border-transparent border-t-white rounded-full animate-spin duration-1000" />
              
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-8 h-8 text-white absolute animate-pulse">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
            </div>

            <div className="space-y-3 max-w-sm">
              <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase block animate-pulse">
                Executive Terminal
              </span>
              
              <h3 className="text-white text-lg font-light tracking-widest uppercase">
                {checkoutStep === 'allocating' && 'ALLOCATING SPECIMENS...'}
                {checkoutStep === 'routing' && 'ROUTING SECURED FUNDS...'}
                {checkoutStep === 'registering' && 'REGISTERING COLLAR ENGRAVING...'}
              </h3>
              
              <p className="text-white/30 text-[10px] tracking-wider leading-relaxed font-light uppercase">
                {checkoutStep === 'allocating' && 'Verifying warehouse allocation of numbered imperial reserve series. Securing physical vessel glass containment.'}
                {checkoutStep === 'routing' && 'Establishing secure peer-to-peer ledger tunnel. Liquidating reserve tokens under quantum key encryption. Signature verified.'}
                {checkoutStep === 'registering' && 'Initializing physical diamond tip laser collar engraver. Recording serial tag inside the L\'Ambre Rouge provenance archive.'}
              </p>
            </div>
            
            {/* Terminal feedback lines */}
            <div className="w-full bg-[#050304] border border-white/[0.04] p-3 rounded-lg text-left font-mono text-[8px] text-white/40 space-y-1">
              <p className="text-emerald-500">▶ SECURE SHIELD ESTABLISHED // AES-256</p>
              <p>▶ ALLOCATION CODE: LR-EDITION-A99</p>
              {checkoutStep !== 'allocating' && <p className="text-emerald-500">▶ FUNDS SECURED AND AUTHENTICATED</p>}
              {checkoutStep === 'registering' && <p className="text-white animate-pulse">▶ ENGRAVING COLLAR № ...</p>}
            </div>
          </div>
        ) : (
          /* ACQUISITION SECURED & CONFIRMED VIEW */
          <div className="flex-1 flex flex-col justify-between p-6">
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
              {/* Confirmed Emblem */}
              <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 rounded-full flex items-center justify-center border border-white/40 shadow-[0_0_40px_rgba(255,255,255,0.15)] relative">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
              </div>

              <div className="space-y-2">
                <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase block font-semibold">Provenance Verified</span>
                <h3 className="text-white text-2xl font-bold tracking-wider uppercase font-serif">ACQUISITION SECURED</h3>
                <p className="text-white/40 text-[10px] tracking-wider max-w-xs mx-auto leading-relaxed">
                  Your rare specimen has been allocated. A premium white-glove executive courier has been dispatched.
                </p>
              </div>

              {/* Secure receipt ticket */}
              <div className="w-full bg-[#050304] border border-white/[0.05] p-5 rounded-xl text-left space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
                
                <div className="flex justify-between border-b border-white/[0.04] pb-3">
                  <div>
                    <p className="text-white/30 text-[8px] uppercase tracking-widest font-extralight">Secured Item</p>
                    <p className="text-white text-xs font-normal mt-0.5">L'Ambre Rouge Absolue</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/30 text-[8px] uppercase tracking-widest font-extralight">Allocation Vol</p>
                    <p className="text-white text-xs font-normal mt-0.5">{quantity}x 100ml Vessel</p>
                  </div>
                </div>

                <div className="flex justify-between border-b border-white/[0.04] pb-3">
                  <div>
                    <p className="text-white/30 text-[8px] uppercase tracking-widest font-extralight">Registry Collar Tag</p>
                    <p className="text-white text-xs font-medium mt-0.5">№ {serialNum ? String(serialNum).padStart(3, '0') : '142'} / 500</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/30 text-[8px] uppercase tracking-widest font-extralight">Courier ETA</p>
                    <p className="text-white text-xs font-normal mt-0.5">24 - 48 Hours Express</p>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-white/30 text-[8px] uppercase tracking-widest font-extralight">Total Settled</span>
                  <span className="text-white text-sm font-semibold">${320 * quantity}.00 USD</span>
                </div>
              </div>
            </div>

            {/* Conclude Session */}
            <div className="space-y-3">
              <button 
                onClick={handleCloseCart}
                className="w-full py-4 bg-white text-black text-[10px] tracking-[0.3em] uppercase rounded-lg border border-transparent hover:bg-transparent hover:text-white hover:border-white transition-all duration-700 font-bold cursor-pointer"
              >
                CONCLUDE TRANSACTION SESSION
              </button>
              <p className="text-white/20 text-[8px] tracking-widest text-center uppercase font-extralight">
                Provenance certification code: LR-{serialNum}-500SEC
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
