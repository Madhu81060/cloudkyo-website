'use client'
import { TrendingUp, Layers, ExternalLink } from 'lucide-react'

const projects = [
  { id:'1', emoji:'🏦', title:'Fintech Cloud Migration', desc:'Complete migration from on-premise to AWS microservices for a Series-B fintech company with zero downtime deployment.', tech:['AWS','Kubernetes','Terraform','PostgreSQL'], industry:'Finance', outcome:'Major cloud cost savings · 99.9% uptime · Faster deployments', g:'from-blue-900 via-blue-700 to-sky-500' },
  { id:'2', emoji:'🚚', title:'Real-time Logistics Dashboard', desc:'Event-driven analytics platform processing millions of events per day with live fleet tracking dashboards.', tech:['GCP','Apache Kafka','React','BigQuery'], industry:'Logistics', outcome:'60% faster decisions · Real-time visibility · Scalable', g:'from-indigo-900 via-blue-800 to-blue-500' },
  { id:'3', emoji:'🏥', title:'HIPAA-Compliant Healthcare Platform', desc:'End-to-end patient management with full HIPAA compliance, HL7 integration, and telemedicine on Azure.', tech:['Azure','Node.js','PostgreSQL','.NET'], industry:'Healthcare', outcome:'Full HIPAA compliance · Thousands of patients · 4.9★', g:'from-sky-900 via-blue-700 to-cyan-500' },
]

export default function Projects() {
  return (
    <section id="projects" className="sp" style={{ background:'var(--bg)' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><Layers className="w-3 h-3" />Case Studies</span>
          <h2 className="stitle">Featured Projects</h2>
          <p className="text-sm md:text-lg max-w-2xl mx-auto" style={{ color:'var(--text-muted)' }}>Real results for real clients — what we built and the impact delivered.</p>
          <div className="div"><div className="dline" /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {projects.map(p => (
            <div key={p.id} className="card group overflow-hidden cursor-default">
              <div className={`relative h-36 md:h-48 bg-gradient-to-br ${p.g} flex items-center justify-center`}>
                <div className="text-5xl md:text-6xl">{p.emoji}</div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 md:px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full">{p.industry}</span>
                </div>
              </div>
              <div className="p-5 md:p-7">
                <h3 className="text-base md:text-xl font-bold mb-2 md:mb-3 group-hover:text-ck-blue transition-colors leading-snug" style={{ color:'var(--text)', fontFamily:'var(--font-display)' }}>{p.title}</h3>
                <p className="text-xs md:text-sm leading-relaxed mb-3 md:mb-4" style={{ color:'var(--text-muted)' }}>{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">{p.tech.map(t => <span key={t} className="tag">{t}</span>)}</div>
                <div className="flex items-start gap-2 p-2.5 md:p-3 rounded-xl" style={{ background:'var(--bg-soft)', border:'1px solid var(--border)' }}>
                  <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4 text-ck-sky mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-ck-blue">{p.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 md:mt-12 text-center">
          <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })} className="btn-primary text-sm md:text-base">
            Start a Similar Project <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
