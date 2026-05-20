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
        {/* Extreme Colossal Typography */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[180vw] md:w-[150vw] text-center z-0 flex flex-col items-center justify-center opacity-80 mix-blend-screen">
          <h1 className="animate-item animate-fade delay-100 text-[28vw] md:text-[22vw] font-cinzel font-normal text-white tracking-tighter uppercase leading-[0.5] whitespace-nowrap ml-[-10vw]">
            L'AMBRE
          </h1>
          <h1 className="animate-item animate-fade delay-300 text-[28vw] md:text-[22vw] font-cinzel font-light text-white/30 tracking-tight uppercase leading-[0.5] whitespace-nowrap ml-[15vw] mt-4">
            ROUGE
          </h1>
        </div>
        {/* Microscopic UI Corners */}
        <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10 pointer-events-auto">
           <p className="animate-item animate-fade delay-400 text-white/30 text-[8px] tracking-[0.5em] uppercase">
             [ 01 ]
           </p>
        </div>
        <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-10 pointer-events-auto flex items-center gap-4 cursor-pointer" onClick={handleAcquire} onMouseEnter={() => audio.playClick()}>
          <p className="animate-item animate-fade delay-500 text-white/50 text-[9px] tracking-[0.3em] uppercase hover:text-white transition-colors">
            Acquire
          </p>
          <div className="animate-item animate-slide-left delay-600 w-12 h-[1px] bg-white/30"></div>
        </div>
      </section>

      {/* ====== SECTION 2: ALCHEMY (DOSSIER) ====== */}
      <section className="section-2 section-fragrance relative w-full h-screen snap-start snap-always flex items-center justify-center px-6 md:px-12 pointer-events-none overflow-hidden">
        {/* Massive Centered Editorial Text */}
        <div className="absolute inset-0 flex items-center justify-center z-0 text-center pointer-events-auto">
          <div className="w-[85vw] max-w-5xl opacity-90 mix-blend-screen">
             <p className="animate-item animate-fade delay-200 font-cinzel text-3xl md:text-5xl lg:text-7xl font-light leading-[1.1] tracking-tight text-white/80">
               "An uncompromising marriage of <span className="italic text-white">forbidden velvet crimson rose</span>, scorched amber resins, and obsidian incense."
             </p>
          </div>
        </div>
        {/* Micro Footnotes (Asymmetric) */}
        <div className="absolute top-[20vh] left-[5vw] md:left-[10vw] z-10 hidden sm:block">
           <p className="animate-item animate-fade delay-400 text-white/40 text-[9px] tracking-[0.4em] uppercase mb-1">+ Damask Rose</p>
           <p className="animate-item animate-fade delay-500 text-white/20 text-[8px] tracking-widest uppercase">Cold Extraction</p>
        </div>
        <div className="absolute bottom-[20vh] right-[5vw] md:right-[10vw] z-10 hidden sm:block text-right">
           <p className="animate-item animate-fade delay-600 text-white/40 text-[9px] tracking-[0.4em] uppercase mb-1">Liquid Gold +</p>
           <p className="animate-item animate-fade delay-700 text-white/20 text-[8px] tracking-widest uppercase">Cognac-Amber Resin</p>
        </div>
      </section>

      {/* ====== SECTION 3: COMPOSITION (VOID) ====== */}
      <section className="section-3 section-composition relative w-full h-screen snap-start snap-always flex items-center pointer-events-none overflow-hidden">
        {/* Layered Floating Text Void */}
        <div className="absolute top-[15vh] right-[5vw] text-right z-0">
          <p className="animate-item animate-fade delay-100 font-cinzel text-5xl md:text-7xl text-white/10 tracking-widest uppercase">Prologue</p>
          <p className="animate-item animate-fade delay-200 text-[9px] text-white/30 tracking-[0.5em] mt-2">+ Saffron & Crimson Berries</p>
        </div>
        <div className="absolute top-[40vh] left-[5vw] text-left z-10">
          <p className="animate-item animate-fade delay-300 font-cinzel text-6xl md:text-[9rem] text-white/40 tracking-tighter uppercase italic">Soul</p>
          <p className="animate-item animate-fade delay-400 text-[9px] text-white/50 tracking-[0.5em] mt-2">+ Turkish Rose & Black Amber</p>
        </div>
        <div className="absolute bottom-[10vh] right-[10vw] text-right z-0">
          <p className="animate-item animate-fade delay-500 font-cinzel text-5xl md:text-7xl text-white/5 tracking-widest uppercase">Anchor</p>
          <p className="animate-item animate-fade delay-600 text-[9px] text-white/20 tracking-[0.5em] mt-2">+ Vanilla & Mahogany Wood</p>
        </div>
      </section>

      {/* ====== SECTION 4: GEOMETRY (ARCHITECTURE) ====== */}
      <section className="section-4 relative w-full h-screen snap-start snap-always flex items-center justify-center pointer-events-none overflow-hidden">
        {/* Giant Number Background */}
        <div className="absolute inset-0 flex items-center justify-center z-0 opacity-[0.03] pointer-events-none">
           <span className="font-cinzel text-[50vw] leading-none">01</span>
        </div>
        {/* Abstract Borders */}
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-white/[0.03] hidden md:block"></div>
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-white/[0.03] hidden md:block"></div>
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/[0.03] hidden md:block"></div>
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/[0.03] hidden md:block"></div>
        {/* Text Specs */}
        <div className="absolute top-[20vh] md:top-[30vh] left-8 md:left-[26vw] z-10">
          <p className="animate-item animate-fade delay-200 text-white/20 text-[8px] tracking-[0.4em] uppercase mb-2">Vessel Architecture</p>
          <h3 className="animate-item animate-fade delay-300 font-cinzel text-2xl md:text-3xl text-white">Monolith Crystal</h3>
          <p className="animate-item animate-fade delay-400 text-white/30 text-[9px] mt-2 tracking-widest uppercase">Precisely weighted 320g</p>
        </div>
        <div className="absolute bottom-[20vh] md:bottom-[30vh] right-8 md:right-[26vw] text-right z-10">
          <p className="animate-item animate-fade delay-500 text-white/20 text-[8px] tracking-[0.4em] uppercase mb-2">Hermetic Seal</p>
          <h3 className="animate-item animate-fade delay-600 font-cinzel text-2xl md:text-3xl text-white italic">IPX7 Isolation</h3>
          <p className="animate-item animate-fade delay-700 text-white/30 text-[9px] mt-2 tracking-widest uppercase">Magnetic tactile snap</p>
        </div>
      </section>

      {/* ====== SECTION 5: THE PAUSE (VOID) ====== */}
      <section className="section-5 relative w-full h-screen snap-start snap-always flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <p className="animate-item animate-fade delay-300 text-white/20 text-[9px] tracking-[1em] uppercase font-light">The Final Distillation</p>
        </div>
      </section>

      {/* ====== SECTION 6: SIGNATURE BOUTIQUE (INVISIBLE UI) ====== */}
      <section className="section-6 section-signature relative w-full h-screen snap-start snap-always flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-auto">
          <div className="flex flex-col items-center group cursor-pointer" onClick={handleAcquire} onMouseEnter={() => audio.playClick()}>
             <span className="animate-item animate-fade delay-200 font-cinzel text-3xl md:text-5xl lg:text-6xl text-white tracking-widest mb-6 group-hover:text-white/60 transition-colors duration-700">SECURE THE RESERVE</span>
             <div className="animate-item animate-fade delay-400 w-full max-w-sm h-[1px] bg-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-white w-0 group-hover:w-full transition-all duration-1000 ease-out"></div>
             </div>
             <p className="animate-item animate-fade delay-500 text-white/30 text-[9px] tracking-[0.5em] uppercase mt-6 group-hover:tracking-[0.6em] transition-all duration-700">Limited Allocation: $320</p>
          </div>
        </div>
        <p className="absolute bottom-8 left-0 right-0 text-white/[0.04] text-[8px] tracking-[0.3em] text-center animate-item animate-fade delay-700 font-extralight uppercase">
          © 2026 MAISON DE LUXE · ENGINEERED FOR SENSORY EXCELLENCE
        </p>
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
