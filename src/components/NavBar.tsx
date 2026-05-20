import { motion } from 'framer-motion'

export function NavBar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-20 pointer-events-none"
    >
      <div className="pointer-events-auto">
        <span className="font-serif text-white/80 text-lg tracking-[0.15em]">SAUVAGE</span>
      </div>
      <div className="hidden md:flex items-center gap-10 pointer-events-auto">
        <button className="text-white/40 text-xs tracking-[0.2em] uppercase hover:text-white/80 transition-colors duration-500">
          Collection
        </button>
        <button className="text-white/40 text-xs tracking-[0.2em] uppercase hover:text-white/80 transition-colors duration-500">
          Heritage
        </button>
        <button className="text-white/40 text-xs tracking-[0.2em] uppercase hover:text-white/80 transition-colors duration-500">
          Stores
        </button>
      </div>
      <div className="flex items-center gap-6 pointer-events-auto">
        <button className="text-white/40 hover:text-white/80 transition-colors duration-500">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        </button>
        <button className="text-white/40 hover:text-white/80 transition-colors duration-500 relative">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500/80 rounded-full text-[8px] flex items-center justify-center text-white font-medium">0</span>
        </button>
      </div>
    </motion.nav>
  )
}
