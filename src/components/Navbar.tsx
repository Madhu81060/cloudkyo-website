'use client'
import { useState, useEffect, useCallback } from 'react'
import { Menu, X, Cloud } from 'lucide-react'

const NAV = [
  { href:'#home',         label:'Home' },
  { href:'#services',     label:'Services' },
  { href:'#technologies', label:'Tech Stack' },
  { href:'#projects',     label:'Projects' },
  { href:'#team',         label:'Team' },
  { href:'#testimonials', label:'Reviews' },
  { href:'#blog',         label:'Blog' },
  { href:'#contact',      label:'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = useCallback((href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior:'smooth' })
  }, [])

  const bg       = scrolled ? 'bg-white/96 backdrop-blur-xl shadow-lg' : 'bg-transparent'
  const logoText = scrolled ? 'text-ck-navy' : 'text-white'
  const logoSub  = scrolled ? 'text-ck-blue' : 'text-sky-200'
  const linkCls  = scrolled ? 'text-slate-600 hover:text-ck-blue' : 'text-white/85 hover:text-white'
  const ham      = scrolled ? 'text-ck-navy' : 'text-white'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bg}`}>
      <div className="mx px-4 sm:px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">

          <button onClick={() => go('#home')} className="flex items-center gap-2 md:gap-3 group flex-shrink-0">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-ck-blue to-ck-sky flex items-center justify-center shadow-lg">
              <Cloud className="w-4 h-4 md:w-5 md:h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-none">
              <div className={`text-lg md:text-xl font-bold tracking-tight transition-colors ${logoText}`} style={{ fontFamily:'Playfair Display,serif' }}>
                Cloud<span className="text-ck-sky">kyo</span>
              </div>
              <div className={`text-[9px] md:text-[10px] font-semibold tracking-widest uppercase transition-colors ${logoSub}`}>
                Solutions Pvt Ltd
              </div>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV.map(l => (
              <button key={l.href} onClick={() => go(l.href)}
                className={`text-sm font-medium relative group transition-colors ${linkCls}`}>
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-ck-sky group-hover:w-full transition-all duration-300 rounded-full" />
              </button>
            ))}
          </div>

          <div className="hidden lg:block">
            <button onClick={() => go('#contact')} className="btn text-sm px-5 py-2.5">Get Started</button>
          </div>

          <button onClick={() => setOpen(o => !o)} className={`lg:hidden p-2 rounded-lg ${ham}`}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-blue-50 shadow-2xl">
          <div className="mx px-4 py-3 space-y-1">
            {NAV.map(l => (
              <button key={l.href} onClick={() => go(l.href)}
                className="block w-full text-left px-4 py-3 text-sm text-slate-700 font-medium hover:bg-ck-light hover:text-ck-blue rounded-xl transition-colors">
                {l.label}
              </button>
            ))}
            <div className="pt-2 pb-2">
              <button onClick={() => go('#contact')} className="btn w-full text-sm">Get Started</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
