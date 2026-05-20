'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Send, Mail, Globe, Linkedin, Loader2, CheckCircle2, MapPin } from 'lucide-react'

const SERVICES = ['Cloud Application Development','Custom Software Development','Data Management & Analytics','Web & Mobile App Development','Cloud Migration & Integration','IT Consulting & Support','Other']
const BUDGETS  = ['< ₹1L / $1.2K','₹1L–5L / $1.2K–6K','₹5L–20L / $6K–24K','> ₹20L / $24K+','Lets discuss']

export default function Contact() {
  const [f, setF] = useState({ name:'', email:'', company:'', service:'', budget:'', message:'' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setF(p => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.name || !f.email || !f.message) { toast.error('Please fill all required fields.'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      })
      if (!res.ok) throw new Error()
      setDone(true)
      toast.success('Message sent! We will reply within 24 hours.')
    } catch {
      toast.error('Failed to send. Please email us at info@cloudkyo.com')
    } finally { setLoading(false) }
  }

  return (
    <section id="contact" className="sp" style={{ background:'var(--bg)' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><Mail className="w-3 h-3" />Get In Touch</span>
          <h2 className="stitle">Let&apos;s Build Something Great</h2>
          <p className="text-sm md:text-lg max-w-xl mx-auto" style={{ color:'var(--muted)' }}>
            Tell us about your project — we reply within 24 hours. You will also receive a confirmation email.
          </p>
          <div className="div"><div className="dline" /></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 max-w-6xl mx-auto">

          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="card p-5 md:p-7">
              <h3 className="font-bold text-lg mb-5" style={{ fontFamily:'Playfair Display,serif', color:'var(--text)' }}>Contact Info</h3>
              {[
                { Icon:Mail,     label:'Email',    val:'info@cloudkyo.com',         href:'mailto:info@cloudkyo.com' },
                { Icon:Globe,    label:'Website',  val:'www.cloudkyo.com',           href:'https://www.cloudkyo.com' },
                { Icon:Linkedin, label:'LinkedIn', val:'Cloudkyo Solutions',         href:'https://linkedin.com/company/cloudkyo-solutions' },
                { Icon:MapPin,   label:'Location', val:'Hyderabad, Telangana, India',href:'#' },
              ].map(({ Icon, label, val, href }) => (
                <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer"
                   className="flex items-center gap-3 mb-4 group">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-ck-blue to-ck-sky flex items-center justify-center flex-shrink-0 shadow-md">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide" style={{ color:'var(--muted)' }}>{label}</div>
                    <div className="text-sm font-semibold group-hover:text-ck-blue transition-colors" style={{ color:'var(--text)' }}>{val}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="rounded-2xl p-5 md:p-7 text-white" style={{ background:'linear-gradient(135deg,#0a2463,#1565c0)' }}>
              <div className="text-3xl mb-3">⚡</div>
              <h4 className="font-bold text-base md:text-lg mb-2">What happens next?</h4>
              <ul className="space-y-2 text-xs md:text-sm" style={{ color:'rgba(147,197,253,0.8)' }}>
                <li>✓ &nbsp;Your message is saved to our system</li>
                <li>✓ &nbsp;You receive a confirmation email instantly</li>
                <li>✓ &nbsp;Our team reviews and replies within 24 hours</li>
                <li>✓ &nbsp;We schedule a free consultation call</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {done ? (
              <div className="card p-8 md:p-12 text-center flex flex-col items-center" style={{ background:'#f0fdf4', border:'1px solid #bbf7d0' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background:'#dcfce7' }}>
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2 text-green-800" style={{ fontFamily:'Playfair Display,serif' }}>Message Sent!</h3>
                <p className="text-green-600 mb-2 text-sm">We will reply within 24 hours.</p>
                <p className="text-green-500 text-xs mb-6">Check your inbox for a confirmation email.</p>
                <button onClick={() => { setDone(false); setF({ name:'',email:'',company:'',service:'',budget:'',message:'' }) }}
                  className="btn text-sm">Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={submit} className="card p-5 md:p-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text)' }}>Full Name <span className="text-red-400">*</span></label>
                    <input type="text" value={f.name} onChange={set('name')} required placeholder="Rahul Sharma" className="inp" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text)' }}>Email <span className="text-red-400">*</span></label>
                    <input type="email" value={f.email} onChange={set('email')} required placeholder="rahul@company.com" className="inp" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text)' }}>Company</label>
                    <input type="text" value={f.company} onChange={set('company')} placeholder="Your Company" className="inp" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text)' }}>Service Interested In</label>
                    <select value={f.service} onChange={set('service')} className="inp">
                      <option value="">Select a service</option>
                      {SERVICES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text)' }}>Budget Range</label>
                  <select value={f.budget} onChange={set('budget')} className="inp">
                    <option value="">Select budget</option>
                    {BUDGETS.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text)' }}>Message <span className="text-red-400">*</span></label>
                  <textarea value={f.message} onChange={set('message')} required rows={5}
                    placeholder="Tell us about your project, goals, and timeline..." className="inp resize-none" />
                </div>
                <button type="submit" disabled={loading} className="btn w-full text-sm">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Sending...</> : <><Send className="w-4 h-4" />Send Message</>}
                </button>
                <p className="text-center text-xs" style={{ color:'var(--muted)' }}>
                  You will receive a confirmation email. We never share your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
