'use client'
import { useState, useRef, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react'

const items = [
  { id:'1', name:'Rahul Sharma',  title:'CTO',            company:'FinTech Startup',     content:'Cloudkyo significantly reduced our AWS costs in just 3 months. Their cloud audit was thorough and savings were immediate. Highly professional team.', rating:5, service:'Cloud Optimization' },
  { id:'2', name:'Priya Menon',   title:'VP Engineering', company:'E-Commerce Platform',  content:'We migrated our entire platform to GCP with zero downtime. The Cloudkyo team was professional, responsive, and delivered exactly what they promised.', rating:5, service:'Cloud Migration' },
  { id:'3', name:'Aditya Reddy',  title:'Founder & CEO',  company:'HealthTech SaaS',      content:'Built our HIPAA-compliant healthcare platform from scratch. They understood compliance requirements perfectly and delivered on time.', rating:5, service:'Custom Software' },
  { id:'4', name:'Sneha Kapoor',  title:'Head of Data',   company:'Logistics Corp',       content:'Their data analytics pipeline transformed our operations. Real-time dashboards, accurate forecasting — exactly what we needed.', rating:5, service:'Data Analytics' },
  { id:'5', name:'Arjun Singh',   title:'Director IT',    company:'Enterprise Group',     content:'The Azure DevOps setup reduced our deployment time dramatically. The team is knowledgeable and post-delivery support is excellent.', rating:5, service:'IT Consulting' },
  { id:'6', name:'Deepa Nair',    title:'Product Manager',company:'EdTech Platform',      content:'Our app went from concept to production in 10 weeks. Clean code, beautiful UI, and the backend on AWS is blazing fast.', rating:5, service:'Web & Mobile Dev' },
]
const avatarColors = ['from-blue-500 to-sky-400','from-indigo-500 to-blue-400','from-sky-500 to-cyan-400','from-blue-600 to-indigo-400','from-sky-600 to-blue-400','from-blue-700 to-sky-500']

export default function Testimonials() {
  const [idx, setIdx] = useState(0)
  const timer = useRef<NodeJS.Timeout>()

  useEffect(() => {
    timer.current = setInterval(() => setIdx(i => (i+1)%items.length), 5000)
    return () => clearInterval(timer.current)
  }, [])

  const prev = () => { clearInterval(timer.current); setIdx(i => (i-1+items.length)%items.length) }
  const next = () => { clearInterval(timer.current); setIdx(i => (i+1)%items.length) }

  // Show 1 on mobile, 2 on tablet, 3 on desktop
  const on1 = [items[idx]]
  const on2 = [items[idx], items[(idx+1)%items.length]]
  const on3 = [items[idx], items[(idx+1)%items.length], items[(idx+2)%items.length]]

  const Card = ({ t, featured }: { t: typeof items[0], featured: boolean }) => (
    <div className={`card p-5 md:p-7 transition-all duration-500 ${featured ? 'ring-2 ring-ck-blue/30 shadow-lg' : ''}`}>
      <Quote className="w-6 h-6 md:w-8 md:h-8 mb-3 md:mb-4" style={{ color:'rgba(41,182,246,0.3)' }} />
      <div className="flex gap-0.5 mb-3 md:mb-4">
        {[...Array(t.rating)].map((_,j) => <Star key={j} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-amber-400 text-amber-400" />)}
      </div>
      <p className="text-xs md:text-sm leading-relaxed mb-4 md:mb-6 italic" style={{ color:'var(--text-muted)' }}>&ldquo;{t.content}&rdquo;</p>
      <div className="flex items-center gap-2 md:gap-3 pt-3 md:pt-4 border-t" style={{ borderColor:'var(--border)' }}>
        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br ${avatarColors[items.indexOf(t)%avatarColors.length]} flex items-center justify-center text-white font-bold text-xs md:text-sm flex-shrink-0`}>
          {t.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="font-bold text-xs md:text-sm truncate" style={{ color:'var(--text)' }}>{t.name}</div>
          <div className="text-xs truncate" style={{ color:'var(--text-muted)' }}>{t.title}, {t.company}</div>
        </div>
        <div className="ml-auto flex-shrink-0"><span className="tag">{t.service.split(' ')[0]}</span></div>
      </div>
    </div>
  )

  return (
    <section id="testimonials" className="sp" style={{ background:'var(--bg-soft)' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><MessageSquare className="w-3 h-3" />Client Reviews</span>
          <h2 className="stitle">What Our Clients Say</h2>
          <p className="text-sm md:text-lg max-w-xl mx-auto" style={{ color:'var(--text-muted)' }}>Hear directly from the teams we have helped.</p>
          <div className="div"><div className="dline" /></div>
        </div>

        {/* Mobile: 1 card */}
        <div className="sm:hidden mb-6">
          {on1.map((t,i) => <Card key={`${t.id}-${i}`} t={t} featured={true} />)}
        </div>
        {/* Tablet: 2 cards */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 gap-4 mb-6">
          {on2.map((t,i) => <Card key={`${t.id}-${i}`} t={t} featured={i===0} />)}
        </div>
        {/* Desktop: 3 cards */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">
          {on3.map((t,i) => <Card key={`${t.id}-${i}`} t={t} featured={i===0} />)}
        </div>

        <div className="flex items-center justify-center gap-3 md:gap-4">
          <button onClick={prev} className="p-2 md:p-2.5 rounded-full border hover:border-ck-blue hover:text-ck-blue transition-colors"
                  style={{ borderColor:'var(--border)', color:'var(--text-muted)' }}>
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <div className="flex gap-1.5 md:gap-2">
            {items.map((_,i) => (
              <button key={i} onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i===idx ? 'w-6 md:w-8 bg-ck-blue' : 'w-2 bg-slate-300'}`} />
            ))}
          </div>
          <button onClick={next} className="p-2 md:p-2.5 rounded-full border hover:border-ck-blue hover:text-ck-blue transition-colors"
                  style={{ borderColor:'var(--border)', color:'var(--text-muted)' }}>
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
