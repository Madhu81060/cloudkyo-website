import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Cloudkyo Solutions Pvt Ltd',
  description: 'Privacy Policy for Cloudkyo Solutions Pvt Ltd — how we collect, use and protect your data.',
}

export default function PrivacyPolicy() {
  return (
    <main style={{ background:'#f8faff', minHeight:'100vh' }}>

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#050e24 0%,#0a2463 60%,#1565c0 100%)' }}>
        <div className="mx px-4 sm:px-6 md:px-12 py-16 md:py-20 pt-24 md:pt-28">
          <Link href="/" className="inline-flex items-center gap-2 text-sky-300 hover:text-white text-sm font-medium mb-6 md:mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <Shield className="w-5 h-5 md:w-6 md:h-6 text-sky-300" />
            </div>
            <span className="px-3 py-1.5 bg-white/10 border border-white/20 text-sky-300 text-xs font-bold rounded-full uppercase tracking-widest">Legal</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily:'Playfair Display,serif' }}>Privacy Policy</h1>
          <p className="text-blue-200/70 text-base md:text-lg max-w-2xl">How Cloudkyo Solutions Pvt Ltd collects, uses, and protects your information.</p>
          <p className="text-blue-200/40 text-sm mt-3">Last updated: May 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="mx px-4 sm:px-6 md:px-12 py-10 md:py-16 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-10 lg:p-12 space-y-8 md:space-y-10">

          {[
            {
              title:'1. Introduction',
              content: (
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  Cloudkyo Solutions Pvt Ltd (&ldquo;Cloudkyo&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting your privacy.
                  This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website <strong>www.cloudkyo.com</strong> or contact us. By using our website, you agree to this policy.
                </p>
              )
            },
            {
              title:'2. Information We Collect',
              content: (
                <div>
                  <p className="font-semibold text-ck-blue mb-3 text-sm md:text-base">2.1 Information You Provide</p>
                  <ul className="space-y-2 text-slate-600 text-sm md:text-base mb-5">
                    {['Name, email address, and company name from our contact form','Project details and budget information you share','Email address when you message us','Chat messages via our live chat widget'].map(i=>(
                      <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-ck-sky mt-2 flex-shrink-0"/>{i}</li>
                    ))}
                  </ul>
                  <p className="font-semibold text-ck-blue mb-3 text-sm md:text-base">2.2 Automatically Collected</p>
                  <ul className="space-y-2 text-slate-600 text-sm md:text-base">
                    {['Browser type and version','Device type (mobile or desktop)','Pages visited and time on site'].map(i=>(
                      <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-ck-sky mt-2 flex-shrink-0"/>{i}</li>
                    ))}
                  </ul>
                </div>
              )
            },
            {
              title:'3. How We Use Your Information',
              content: (
                <ul className="space-y-2 text-slate-600 text-sm md:text-base">
                  {['Respond to your enquiries and provide requested services','Send you newsletters and updates (only if you subscribed)','Improve our website based on usage patterns','Comply with legal obligations','Prevent fraudulent activity and ensure security'].map(i=>(
                    <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-ck-blue mt-2 flex-shrink-0"/>{i}</li>
                  ))}
                </ul>
              )
            },
            {
              title:'4. Data Storage & Security',
              content: (
                <div>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                    Your data is stored securely using <strong>Supabase</strong> (PostgreSQL-based), with enterprise-grade security. We implement:
                  </p>
                  <ul className="space-y-2 text-slate-600 text-sm md:text-base">
                    {['Row Level Security (RLS) on all database tables','HTTPS encryption for all data in transit','Limited access — only authorized personnel can view data','We never sell, rent, or share your personal information'].map(i=>(
                      <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-ck-sky mt-2 flex-shrink-0"/>{i}</li>
                    ))}
                  </ul>
                </div>
              )
            },
            {
              title:'5. Email Communications',
              content: (
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  When you submit our contact form, you will receive an automatic confirmation email. Our team will also receive your enquiry via email. 
                  We use SMTP (nodemailer) for email delivery. You may unsubscribe from our newsletter at any time by contacting us at info@cloudkyo.com.
                </p>
              )
            },
            {
              title:'6. Cookies & Local Storage',
              content: (
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  Our website uses minimal browser storage (localStorage) to remember preferences such as liked blog posts. 
                  We do not use third-party tracking cookies or advertising cookies. You can clear this data at any time via your browser settings.
                </p>
              )
            },
            {
              title:'7. Third-Party Services',
              content: (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs md:text-sm">
                    <thead>
                      <tr style={{ background:'#e3f2fd' }}>
                        <th className="text-left px-3 md:px-4 py-2 md:py-3 text-ck-navy font-bold rounded-tl-xl">Service</th>
                        <th className="text-left px-3 md:px-4 py-2 md:py-3 text-ck-navy font-bold">Purpose</th>
                        <th className="text-left px-3 md:px-4 py-2 md:py-3 text-ck-navy font-bold rounded-tr-xl">Privacy Link</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Supabase','Database storage','supabase.com/privacy'],
                        ['Vercel','Website hosting','vercel.com/legal/privacy-policy'],
                        ['Google Fonts','Typography','policies.google.com/privacy'],
                        ['Nodemailer/SMTP','Email delivery','N/A — self-hosted'],
                      ].map(([s,p,u],i)=>(
                        <tr key={s} style={{ background: i%2===0 ? '#f8faff' : 'white' }}>
                          <td className="px-3 md:px-4 py-2 md:py-3 font-semibold text-ck-blue">{s}</td>
                          <td className="px-3 md:px-4 py-2 md:py-3 text-slate-600">{p}</td>
                          <td className="px-3 md:px-4 py-2 md:py-3">
                            {u.startsWith('N/A') ? <span className="text-slate-400">{u}</span> :
                              <a href={`https://${u}`} target="_blank" rel="noopener noreferrer" className="text-ck-blue hover:underline">{u}</a>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            },
            {
              title:'8. Your Rights',
              content: (
                <div>
                  <ul className="space-y-2 text-slate-600 text-sm md:text-base mb-4">
                    {['Access the personal data we hold about you','Request correction of inaccurate data','Request deletion of your personal data','Unsubscribe from newsletter at any time','Withdraw consent for data processing'].map(i=>(
                      <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-ck-blue mt-2 flex-shrink-0"/>{i}</li>
                    ))}
                  </ul>
                  <p className="text-slate-600 text-sm md:text-base">
                    To exercise these rights, contact us at{' '}
                    <a href="mailto:info@cloudkyo.com" className="text-ck-blue font-semibold hover:underline">info@cloudkyo.com</a>
                  </p>
                </div>
              )
            },
            {
              title:'9. Changes to This Policy',
              content: (
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you by posting the new policy with an updated date. 
                  We encourage you to review this page periodically.
                </p>
              )
            },
            {
              title:'10. Contact Us',
              content: (
                <div className="rounded-2xl p-5 md:p-6 text-white" style={{ background:'linear-gradient(135deg,#0a2463,#1565c0)' }}>
                  <div className="space-y-1.5 text-sm md:text-base">
                    <div><span className="text-sky-300 font-semibold">Company: </span>Cloudkyo Solutions Pvt Ltd</div>
                    <div><span className="text-sky-300 font-semibold">Email: </span>
                      <a href="mailto:info@cloudkyo.com" className="hover:text-ck-sky transition-colors">info@cloudkyo.com</a>
                    </div>
                    <div><span className="text-sky-300 font-semibold">Website: </span>
                      <a href="https://www.cloudkyo.com" target="_blank" rel="noopener noreferrer" className="hover:text-ck-sky transition-colors">www.cloudkyo.com</a>
                    </div>
                    <div><span className="text-sky-300 font-semibold">Location: </span>Hyderabad, Telangana, India</div>
                  </div>
                </div>
              )
            },
          ].map((sec, i) => (
            <div key={sec.title}>
              {i > 0 && <div className="h-px bg-slate-100 mb-8 md:mb-10" />}
              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-5" style={{ fontFamily:'Playfair Display,serif', color:'#0a2463' }}>{sec.title}</h2>
              {sec.content}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="btn text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
