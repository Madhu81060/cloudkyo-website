'use client'
import Link from 'next/link'
import { Cloud, Mail, Globe, Linkedin } from 'lucide-react'

const SERVICES = [
  'Cloud App Development',
  'Custom Software',
  'Data & Analytics',
  'Web & Mobile Apps',
  'Cloud Migration',
  'IT Consulting',
]

const COMPANY = [
  { label:'About Us',       href:'#about' },
  { label:'Case Studies',   href:'#projects' },
  { label:'Blog',           href:'#blog' },
  { label:'Contact',        href:'#contact' },
  { label:'Privacy Policy', href:'/privacy-policy' },
]

export default function Footer() {
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior:'smooth' })

  return (
    <footer style={{ background:'#050e24' }}>
      <div className="mx px-4 sm:px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ck-blue to-ck-sky flex items-center justify-center">
                <Cloud className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold text-white" style={{ fontFamily:'Playfair Display,serif' }}>
                  Cloud<span className="text-ck-sky">kyo</span>
                </div>
                <div className="text-[10px] font-semibold tracking-widest uppercase text-white/50">Solutions Pvt Ltd</div>
              </div>
            </div>

            {/* White description text */}
            <p className="text-sm leading-relaxed mb-6 max-w-sm text-white/70">
              Your one-stop cloud and software development partner. Premium services, affordable prices — from Hyderabad to the world.
            </p>

            {/* White contact details */}
            <div className="space-y-3">
              {[
                { Icon:Mail,     v:'info@cloudkyo.com',  href:'mailto:info@cloudkyo.com' },
                { Icon:Globe,    v:'www.cloudkyo.com',   href:'https://www.cloudkyo.com' },
                { Icon:Linkedin, v:'LinkedIn',            href:'https://linkedin.com/company/cloudkyo-solutions' },
              ].map(({ Icon, v, href }) => (
                <a key={v} href={href}
                   target={href.startsWith('http') ? '_blank' : undefined}
                   rel="noopener noreferrer"
                   className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition-colors">
                  <Icon className="w-4 h-4 text-ck-sky flex-shrink-0" /> {v}
                </a>
              ))}
            </div>
          </div>

          {/* Services - blue headings, white text */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-ck-sky">Services</h4>
            <ul className="space-y-3">
              {SERVICES.map(s => (
                <li key={s}>
                  <button
                    onClick={() => go('#services')}
                    className="text-sm text-white/70 hover:text-white transition-colors text-left w-full">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company - blue headings, white text */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-5 text-ck-sky">Company</h4>
            <ul className="space-y-3">
              {COMPANY.map(l => (
                <li key={l.label}>
                  {l.href.startsWith('/') ? (
                    <Link href={l.href} className="text-sm text-white/70 hover:text-white transition-colors block">
                      {l.label}
                    </Link>
                  ) : (
                    <button onClick={() => go(l.href)} className="text-sm text-white/70 hover:text-white transition-colors text-left w-full">
                      {l.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom - only copyright */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)' }}>
        <div className="mx px-4 sm:px-6 md:px-12 py-4 text-center">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Cloudkyo Solutions Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
