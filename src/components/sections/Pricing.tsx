'use client'
import { useState } from 'react'
import { Check, X, Zap } from 'lucide-react'

const plans = [
  {
    name:'Starter', popular:false,
    monthlyINR:'49,999', annualINR:'39,999', monthlyUSD:'599', annualUSD:'479',
    desc:'Perfect for startups getting started with cloud.',
    features:[
      {t:'Cloud architecture review',ok:true},
      {t:'1 cloud platform (AWS/Azure/GCP)',ok:true},
      {t:'Up to 3 services/microservices',ok:true},
      {t:'Basic CI/CD pipeline setup',ok:true},
      {t:'Monthly cost optimization report',ok:true},
      {t:'Email support (48hr response)',ok:true},
      {t:'Multi-cloud setup',ok:false},
      {t:'Dedicated cloud engineer',ok:false},
    ],
    cta:'Get Started',
  },
  {
    name:'Professional', popular:true,
    monthlyINR:'1,29,999', annualINR:'99,999', monthlyUSD:'1,499', annualUSD:'1,199',
    desc:'For growing companies needing serious cloud infrastructure.',
    features:[
      {t:'Full cloud architecture design',ok:true},
      {t:'Multi-cloud support',ok:true},
      {t:'Unlimited microservices',ok:true},
      {t:'Advanced CI/CD + GitOps',ok:true},
      {t:'Weekly performance reports',ok:true},
      {t:'Priority support (12hr response)',ok:true},
      {t:'Kubernetes cluster management',ok:true},
      {t:'Security & compliance audit',ok:true},
    ],
    cta:'Start Free Trial',
  },
  {
    name:'Enterprise', popular:false,
    monthlyINR:'Custom', annualINR:'Custom', monthlyUSD:'Custom', annualUSD:'Custom',
    desc:'Fully bespoke solutions with a dedicated team.',
    features:[
      {t:'Everything in Professional',ok:true},
      {t:'Dedicated cloud engineer(s)',ok:true},
      {t:'Custom SLA (99.99% uptime)',ok:true},
      {t:'24/7 monitoring & on-call support',ok:true},
      {t:'On-site consulting (Hyderabad)',ok:true},
      {t:'Custom integrations & automation',ok:true},
      {t:'Executive quarterly reviews',ok:true},
      {t:'Volume discounts',ok:true},
    ],
    cta:'Contact Sales',
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const [cur, setCur] = useState<'INR'|'USD'>('INR')

  const price = (p: typeof plans[0]) => {
    if (p.monthlyINR === 'Custom') return 'Custom'
    if (cur === 'INR') return `₹${annual ? p.annualINR : p.monthlyINR}`
    return `$${annual ? p.annualUSD : p.monthlyUSD}`
  }

  return (
    <section id="pricing" className="sp" style={{ background:'var(--bg)' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><Zap className="w-3 h-3" />Transparent Pricing</span>
          <h2 className="stitle">Affordable Excellence</h2>
          <p className="text-sm md:text-lg max-w-xl mx-auto" style={{ color:'var(--text-muted)' }}>Premium cloud services at startup-friendly prices. No hidden fees.</p>
          <div className="div"><div className="dline" /></div>
        </div>

        {/* Toggles */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 mb-10 md:mb-12">
          <div className="flex items-center p-1 rounded-full" style={{ background:'var(--bg-soft)', border:'1px solid var(--border)' }}>
            {(['Monthly','Annual'] as const).map(b => (
              <button key={b} onClick={() => setAnnual(b==='Annual')}
                className={`px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${(b==='Annual')===annual ? 'bg-ck-blue text-white shadow-md' : ''}`}
                style={(b==='Annual')===annual ? {} : { color:'var(--text-muted)' }}>
                {b}
                {b==='Annual' && <span className="px-1.5 py-0.5 bg-green-500 text-white text-xs rounded-full">-20%</span>}
              </button>
            ))}
          </div>
          <div className="flex items-center p-1 rounded-full" style={{ background:'var(--bg-soft)', border:'1px solid var(--border)' }}>
            {(['INR','USD'] as const).map(c => (
              <button key={c} onClick={() => setCur(c)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all ${cur===c ? 'bg-ck-blue text-white' : ''}`}
                style={cur===c ? {} : { color:'var(--text-muted)' }}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 max-w-5xl mx-auto">
          {plans.map(p => (
            <div key={p.name}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 ${p.popular ? 'md:scale-105 shadow-2xl' : 'card'}`}
              style={p.popular ? { background:'linear-gradient(135deg,#0a2463,#1565c0)' } : {}}>
              {p.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-ck-sky text-white text-xs font-bold rounded-full">Most Popular</div>
              )}
              <div className="p-6 md:p-8">
                <h3 className="text-lg md:text-xl font-bold mb-2" style={{ color: p.popular ? 'white' : 'var(--text)', fontFamily:'var(--font-display)' }}>{p.name}</h3>
                <p className="text-xs md:text-sm mb-5 leading-relaxed" style={{ color: p.popular ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)' }}>{p.desc}</p>
                <div className="mb-5">
                  <div className="text-3xl md:text-4xl font-bold" style={{ color: p.popular ? 'white' : 'var(--text)', fontFamily:'var(--font-display)' }}>{price(p)}</div>
                  {p.monthlyINR !== 'Custom' && (
                    <div className="text-xs mt-1" style={{ color: p.popular ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)' }}>
                      /month{annual && <span className="text-green-400 font-medium ml-1">· Save 20%</span>}
                    </div>
                  )}
                </div>
                <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all mb-6 ${p.popular ? 'bg-white text-ck-blue hover:bg-ck-light' : 'btn-primary justify-center'}`}>
                  {p.cta}
                </button>
                <div className="space-y-2.5">
                  {p.features.map(f => (
                    <div key={f.t} className="flex items-start gap-2.5">
                      {f.ok
                        ? <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        : <X className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: p.popular ? 'rgba(255,255,255,0.25)' : 'var(--text-muted)', opacity:0.5 }} />}
                      <span className="text-xs md:text-sm" style={{ color: p.popular ? (f.ok ? 'white' : 'rgba(255,255,255,0.4)') : (f.ok ? 'var(--text)' : 'var(--text-muted)'), opacity: f.ok ? 1 : 0.5 }}>
                        {f.t}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs md:text-sm mt-6 md:mt-8" style={{ color:'var(--text-muted)' }}>
          All plans include onboarding support.{' '}
          <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })}
            className="font-semibold hover:underline" style={{ color:'#1565c0' }}>
            Get a custom quote →
          </button>
        </p>
      </div>
    </section>
  )
}
