'use client'
import { Cpu } from 'lucide-react'

const techGroups = [
  { cat:'Cloud Platforms', items:['AWS','Microsoft Azure','Google Cloud','DigitalOcean'] },
  { cat:'DevOps & IaC',    items:['Docker','Kubernetes','Terraform','Ansible','Jenkins','GitHub Actions'] },
  { cat:'Programming',     items:['Python','Java','.NET/C#','Node.js','TypeScript','Go'] },
  { cat:'Databases',       items:['PostgreSQL','MySQL','MongoDB','Redis','DynamoDB'] },
  { cat:'Frontend',        items:['React','Next.js','Vue.js','Flutter','React Native'] },
  { cat:'Monitoring & CI', items:['Prometheus','Grafana','Datadog','GitLab CI','ArgoCD'] },
]

const industries = [
  { icon:'🏥', name:'Healthcare', desc:'HIPAA-compliant' },
  { icon:'💼', name:'Finance',    desc:'Secure fintech' },
  { icon:'🛒', name:'E-Commerce', desc:'Scalable retail' },
  { icon:'🚚', name:'Logistics',  desc:'Real-time tracking' },
  { icon:'🚀', name:'Startups',   desc:'MVP to scale-up' },
  { icon:'🏢', name:'Enterprise', desc:'Complex integrations' },
]

export default function Technologies() {
  return (
    <section id="technologies" className="sp" style={{ background:'#f8faff' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><Cpu className="w-3 h-3" />Tech Stack</span>
          <h2 className="stitle">Technologies We Master</h2>
          <p className="text-sm md:text-lg max-w-xl mx-auto" style={{ color:'#64748b' }}>
            Deep expertise across the modern cloud and software ecosystem.
          </p>
          <div className="div"><div className="dline" /></div>
        </div>

        {/* Blue/White themed tech boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12 md:mb-16">
          {techGroups.map((g, i) => {
            const darkBg  = i % 2 === 0 ? '#1565c0' : '#0a2463'
            const lightBg = '#f0f7ff'
            return (
              <div key={g.cat} className="rounded-2xl overflow-hidden"
                style={{ background:'#fff', border:'1.5px solid #dbeafe', boxShadow:'0 4px 20px rgba(21,101,192,0.10)' }}>
                {/* Dark blue header */}
                <div className="px-5 py-3.5" style={{ background:darkBg }}>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">{g.cat}</h3>
                </div>
                {/* Light blue tags area */}
                <div className="p-4 md:p-5 flex flex-wrap gap-2" style={{ background:lightBg }}>
                  {g.items.map(item => (
                    <span key={item}
                      className="px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all hover:scale-105 cursor-default"
                      style={{ background:'#fff', color:'#1565c0', border:'1.5px solid #bfdbfe', boxShadow:'0 2px 6px rgba(21,101,192,0.08)' }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Industries - blue/white */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-xl md:text-2xl font-bold mb-8 text-center" style={{ fontFamily:'Playfair Display,serif', color:'#0a2463' }}>
            Industries We Serve
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {industries.map((ind, i) => (
              <div key={ind.name}
                className="rounded-2xl p-4 flex flex-col items-center text-center group cursor-default transition-all hover:-translate-y-1"
                style={{ background: i % 2 === 0 ? '#eff6ff' : '#fff', border:'1.5px solid #bfdbfe', boxShadow:'0 2px 12px rgba(21,101,192,0.07)' }}>
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{ind.icon}</div>
                <div className="font-bold text-sm" style={{ color:'#1565c0' }}>{ind.name}</div>
                <div className="text-xs mt-0.5" style={{ color:'#64748b' }}>{ind.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {[
            { v:'~$2M', l:'Cloud Cost Reduction', s:'For a unicorn startup',    e:'💰' },
            { v:'40%',  l:'Avg Cost Optimization', s:'Across all cloud clients', e:'📉' },
            { v:'99.9%',l:'Uptime SLA',            s:'For managed services',     e:'⚡' },
          ].map(m => (
            <div key={m.l} className="relative overflow-hidden rounded-2xl md:rounded-3xl p-6 md:p-8 text-white"
                 style={{ background:'linear-gradient(135deg,#0a2463,#1565c0)' }}>
              <div className="absolute top-3 right-4 text-4xl opacity-20">{m.e}</div>
              <div className="text-3xl md:text-4xl font-bold mb-1" style={{ fontFamily:'Playfair Display,serif' }}>{m.v}</div>
              <div className="font-semibold text-sky-200 text-sm md:text-base mb-0.5">{m.l}</div>
              <div className="text-blue-200/70 text-xs md:text-sm">{m.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
