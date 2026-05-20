'use client'
import { useEffect, useRef } from 'react'
import { Cloud, Code2, BarChart3, Smartphone, ArrowUpCircle, Headphones, ArrowRight, Zap } from 'lucide-react'

const services = [
  { icon:Cloud,         title:'Cloud Application Development',  desc:'Scalable cloud-native apps on AWS, Azure, GCP with microservices and container-first architecture.', grad:'linear-gradient(135deg,#1565c0,#29b6f6)', shadow:'rgba(21,101,192,0.3)', tags:['AWS','Azure','GCP'], bg:'#EFF6FF' },
  { icon:Code2,         title:'Custom Software Development',    desc:'Bespoke software with Python, Java, .NET, Node.js — clean code, scalable, delivered on time.', grad:'linear-gradient(135deg,#4338ca,#818cf8)', shadow:'rgba(67,56,202,0.3)', tags:['Python','Node.js','.NET'], bg:'#EEF2FF' },
  { icon:BarChart3,     title:'Data Management & Analytics',    desc:'End-to-end data pipelines, real-time dashboards, and BI solutions for strategic decisions.', grad:'linear-gradient(135deg,#0891b2,#22d3ee)', shadow:'rgba(8,145,178,0.3)', tags:['BigQuery','Spark','Tableau'], bg:'#ECFEFF' },
  { icon:Smartphone,    title:'Web & Mobile App Development',   desc:'Full-stack web and mobile apps with stunning UX using React, Next.js, Flutter, React Native.', grad:'linear-gradient(135deg,#7c3aed,#a78bfa)', shadow:'rgba(124,58,237,0.3)', tags:['React','Next.js','Flutter'], bg:'#F5F3FF' },
  { icon:ArrowUpCircle, title:'Cloud Migration & Integration',  desc:'Zero-downtime lift-and-shift or full re-architecture. We move your workloads to the cloud safely.', grad:'linear-gradient(135deg,#0369a1,#38bdf8)', shadow:'rgba(3,105,161,0.3)', tags:['Migration','CI/CD','Terraform'], bg:'#F0F9FF' },
  { icon:Headphones,    title:'IT Consulting & Support',        desc:'Cloud cost audits, architecture reviews, and managed support with SLA guarantees.', grad:'linear-gradient(135deg,#1d4ed8,#60a5fa)', shadow:'rgba(29,78,216,0.3)', tags:['Consulting','Support','SLA'], bg:'#EFF6FF' },
]

export default function Services() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting) e.target.classList.add('on') }), { threshold:0.1, rootMargin:'0px 0px -40px 0px' })
    ref.current?.querySelectorAll('.rev').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="services" className="sp" ref={ref} style={{ background:'var(--bg)' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><Zap className="w-3 h-3" />What We Do</span>
          <h2 className="stitle">Our Core Services</h2>
          <p className="text-sm md:text-lg max-w-2xl mx-auto" style={{ color:'var(--muted)' }}>
            Full-spectrum cloud and software services — from ideation to production and beyond.
          </p>
          <div className="div"><div className="dline" /></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {services.map((s,i) => {
            const Icon = s.icon
            return (
              <div key={s.title} className="rev group cursor-default rounded-3xl overflow-hidden"
                style={{ transitionDelay:`${i*80}ms`, background:'#fff', border:'1.5px solid #e2e8f0', boxShadow:'0 2px 16px rgba(0,0,0,0.05)', transition:'all 0.3s ease' }}
                onMouseEnter={e => { const el=e.currentTarget; el.style.transform='translateY(-8px)'; el.style.boxShadow=`0 24px 60px ${s.shadow}`; el.style.borderColor='transparent' }}
                onMouseLeave={e => { const el=e.currentTarget; el.style.transform='translateY(0)'; el.style.boxShadow='0 2px 16px rgba(0,0,0,0.05)'; el.style.borderColor='#e2e8f0' }}>
                {/* Top color bar */}
                <div className="h-1.5 w-full" style={{ background:s.grad }} />
                <div className="p-6 md:p-8">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background:s.grad, boxShadow:`0 8px 24px ${s.shadow}` }}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-3 leading-snug" style={{ color:'#0a2463' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color:'#64748b' }}>{s.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {s.tags.map(t => (
                      <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background:s.bg, color:'#1565c0' }}>{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 pt-4"
                    style={{ borderTop:'1px solid #f1f5f9', color:'#1565c0' }}>
                    Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 md:mt-16 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          style={{ background:'linear-gradient(135deg,#0a2463,#1565c0 60%,#29b6f6)' }}>
          <div className="absolute inset-0 gbg opacity-20" />
          <div className="relative">
            <h3 className="text-xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily:'Playfair Display,serif' }}>
              Not sure which service fits your needs?
            </h3>
            <p className="text-blue-100/80 mb-6 text-sm md:text-base max-w-xl mx-auto">Book a free 30-minute consultation. No commitment, just expert advice.</p>
            <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white font-bold rounded-full hover:bg-blue-50 transition-colors shadow-2xl text-sm md:text-base"
              style={{ color:'#1565c0' }}>
              Book Free Consultation <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
