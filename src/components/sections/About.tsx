'use client'
import { Shield, Award, Users, Zap, Building2 } from 'lucide-react'

const values = [
  { icon:Shield, title:'Transparency',         desc:'Open communication at every stage — no surprises, clear timelines.' },
  { icon:Award,  title:'Quality First',         desc:'Industry-best engineers building solutions that scale for tomorrow.' },
  { icon:Users,  title:'Client Bonds',          desc:'Lasting partnerships, not transactions. Your success is our mission.' },
  { icon:Zap,    title:'Affordable Excellence', desc:'Premium cloud quality at startup-friendly prices. No compromise.' },
]

export default function About() {
  return (
    <section id="about" className="sp" style={{ background:'var(--bg-soft)' }}>
      <div className="mx">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <span className="slabel"><Building2 className="w-3 h-3" />About Us</span>
            <h2 className="stitle">Your One-Stop Shop<br />for All IT Needs</h2>
            <p className="text-sm md:text-lg leading-relaxed mb-4 md:mb-5" style={{ color:'var(--text-muted)' }}>
              Cloudkyo Solutions Pvt Ltd is a cloud-based data and software development company headquartered in Hyderabad, Telangana. We are a team of certified engineers, developers, and IT experts delivering affordable, high-quality technology solutions.
            </p>
            <p className="leading-relaxed mb-7 md:mb-8 text-sm md:text-base" style={{ color:'var(--text-muted)' }}>
              We specialize in AWS, Azure, Google Cloud, Azure DevOps, Terraform, Kubernetes, Docker, Jenkins, Ansible and more — with a proven track record including approximately{' '}
              <strong style={{ color:'#1565c0' }}>$2M in cloud cost reductions</strong> for a unicorn customer.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              {values.map(v => {
                const Icon = v.icon
                return (
                  <div key={v.title} className="flex gap-3">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-ck-blue to-ck-sky flex items-center justify-center flex-shrink-0 shadow-md">
                      <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-sm mb-0.5" style={{ color:'var(--text)' }}>{v.title}</div>
                      <div className="text-xs leading-relaxed" style={{ color:'var(--text-muted)' }}>{v.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative mt-6 lg:mt-0">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden text-white p-7 md:p-10"
                 style={{ background:'linear-gradient(135deg,#0a2463,#1565c0)' }}>
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="w-11 h-11 md:w-14 md:h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-xl md:text-2xl">☁️</div>
                <div>
                  <div className="text-lg md:text-xl font-bold" style={{ fontFamily:'var(--font-display)' }}>Cloud<span style={{ color:'#29b6f6' }}>kyo</span></div>
                  <div className="text-xs tracking-widest uppercase" style={{ color:'#29b6f6' }}>Solutions Pvt Ltd</div>
                </div>
              </div>
              {[
                ['Headquarters','Hyderabad, Telangana, India'],
                ['Specialization','Cloud & Software Development'],
                ['Company Type','Registered Private Limited'],
                ['Website','www.cloudkyo.com'],
                ['Email','info@cloudkyo.com'],
              ].map(([l,v]) => (
                <div key={l} className="border-b border-white/10 py-2.5 md:py-3 last:border-0">
                  <div className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color:'#29b6f6' }}>{l}</div>
                  <div className="text-white font-medium text-sm">{v}</div>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-4 -left-3 md:-bottom-6 md:-left-6 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2 border border-blue-50">
              <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-ck-sky to-ck-blue flex items-center justify-center text-lg">🏆</div>
              <div>
                <div className="font-bold text-xs" style={{ color:'var(--text)' }}>Industry Leader</div>
                <div className="text-xs" style={{ color:'var(--text-muted)' }}>Cost Optimization</div>
              </div>
            </div>
            <div className="absolute -top-4 -right-3 md:-top-6 md:-right-6 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2 border border-blue-50">
              <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-lg">✓</div>
              <div>
                <div className="font-bold text-xs" style={{ color:'var(--text)' }}>Cloud Certified</div>
                <div className="text-xs" style={{ color:'var(--text-muted)' }}>AWS · Azure · GCP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
