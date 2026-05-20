'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react'

const WORDS = ['Cloud Infrastructure','DevOps Pipelines','Custom Software','Data Analytics','Mobile Apps','Cost Optimization']

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [wi, setWi] = useState(0)
  const [disp, setDisp] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const t = WORDS[wi]
    let tm: NodeJS.Timeout
    if (!del && disp.length < t.length) tm = setTimeout(() => setDisp(t.slice(0, disp.length+1)), 80)
    else if (!del && disp.length === t.length) tm = setTimeout(() => setDel(true), 2200)
    else if (del && disp.length > 0) tm = setTimeout(() => setDisp(disp.slice(0,-1)), 40)
    else { setDel(false); setWi(i => (i+1)%WORDS.length) }
    return () => clearTimeout(tm)
  }, [disp, del, wi])

  useEffect(() => {
    const el = heroRef.current; if (!el) return
    const fn = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const x = ((e.clientX-r.left)/r.width-0.5)*40
      const y = ((e.clientY-r.top)/r.height-0.5)*40
      el.querySelectorAll<HTMLElement>('.orb').forEach((o,i) => {
        o.style.transform = `translate(${x*(i+1)*0.25}px,${y*(i+1)*0.25}px)`
      })
    }
    el.addEventListener('mousemove', fn)
    return () => el.removeEventListener('mousemove', fn)
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background:'linear-gradient(135deg,#050e24 0%,#0a2463 50%,#1565c0 100%)' }}>

      <div className="absolute inset-0 bg-grid opacity-40" style={{
        backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%231565c0' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E\")"
      }} />

      <div className="orb absolute top-1/4 right-1/4 w-64 sm:w-96 lg:w-[500px] h-64 sm:h-96 lg:h-[500px] rounded-full opacity-10 transition-transform duration-100"
           style={{ background:'radial-gradient(circle,#29b6f6 0%,transparent 70%)' }} />
      <div className="orb absolute bottom-1/3 left-1/4 w-48 sm:w-72 lg:w-80 h-48 sm:h-72 lg:h-80 rounded-full opacity-10 transition-transform duration-100"
           style={{ background:'radial-gradient(circle,#1565c0 0%,transparent 70%)' }} />

      <div className="relative z-10 container-max px-4 sm:px-6 md:px-12 pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="max-w-4xl">

          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full text-sky-300 text-xs md:text-sm font-medium mb-6 md:mb-8"
               style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)' }}>
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
            </span>
            Hyderabad&apos;s Cloud &amp; IT Partner
          </div>

          <h1 className="font-bold text-white leading-[1.08] mb-5 md:mb-6"
              style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2.25rem,6vw,4.5rem)' }}>
            We Build Your
            <br />
            <span className="gt-anim">
              {disp}<span className="animate-pulse text-ck-sky">|</span>
            </span>
          </h1>

          <p className="text-base md:text-xl text-blue-100/75 max-w-2xl mb-7 md:mb-8 leading-relaxed font-light">
            Cloud-certified experts, developers &amp; DevOps engineers delivering premium IT services at startup-friendly prices — from MVP to enterprise scale.
          </p>

          <div className="flex flex-wrap gap-3 md:gap-5 mb-8 md:mb-10">
            {['AWS Certified','Azure Specialists','GCP Partners','Cloud Cost Experts'].map(t => (
              <div key={t} className="flex items-center gap-1.5 md:gap-2 text-sky-300 text-xs md:text-sm">
                <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-ck-sky flex-shrink-0" />{t}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })} className="btn-primary text-sm md:text-base justify-center sm:justify-start">
              Start Your Project <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <button onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior:'smooth' })}
              className="flex items-center justify-center gap-2 px-6 md:px-7 py-3 md:py-3.5 text-white font-semibold rounded-full hover:bg-white/20 transition-all text-sm md:text-base"
              style={{ background:'rgba(255,255,255,0.10)', border:'1px solid rgba(255,255,255,0.20)' }}>
              View Case Studies
            </button>
          </div>
        </div>
      </div>

      <button onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior:'smooth' })}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 hover:text-white transition-colors"
        style={{ animation:'bounce2 3s ease-in-out infinite' }}>
        <ChevronDown className="w-6 h-6 md:w-7 md:h-7" />
      </button>
    </section>
  )
}
