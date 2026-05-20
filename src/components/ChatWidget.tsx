'use client'
import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Loader2, Bot, User } from 'lucide-react'

const QUICK = ['I need cloud migration help','What are your pricing plans?','I want to reduce cloud costs','Tell me about DevOps services']
const GREET = "Hi! I'm the Cloudkyo assistant. How can we help you today?\n\nAsk about our services, pricing, or leave your details and our team will reach out!"

function autoReply(msg: string, name: string): string {
  const m = msg.toLowerCase()
  if (m.includes('price') || m.includes('cost') || m.includes('pricing'))
    return "Our plans start at ₹49,999/month. Scroll to our Pricing section for details, or fill the Contact form for a custom quote. We respond within 24 hours! 💼"
  if (m.includes('cloud') || m.includes('aws') || m.includes('azure') || m.includes('migrate'))
    return "We are cloud migration experts! We handle AWS, Azure, and GCP migrations — including a $2M cost-saving migration for a unicorn startup. Book a free consultation? 🚀"
  if (m.includes('devops') || m.includes('kubernetes') || m.includes('docker') || m.includes('ci'))
    return "Our DevOps team specializes in Kubernetes, Terraform, Jenkins, GitHub Actions and more. Want to discuss your specific needs? ⚙️"
  if (m.includes('mobile') || m.includes('app') || m.includes('react') || m.includes('flutter'))
    return "We build web and mobile apps using React, Next.js, Flutter, and React Native. Tell us more about what you are building! 📱"
  if (m.includes('data') || m.includes('analytics'))
    return "Our data team builds real-time pipelines, BI dashboards, and analytics systems. What is your data challenge? 📊"
  return `Thanks ${name}! Our team will review your message and reply within 24 hours. You can also email us at info@cloudkyo.com. 🙏`
}

type Msg = { id: string; text: string; from: 'user' | 'bot' }

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<'intro'|'chat'>('intro')
  const [name, setName] = useState('')
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [typing, setTyping] = useState(false)
  const [unread, setUnread] = useState(0)
  const bottom = useRef<HTMLDivElement>(null)

  useEffect(() => { bottom.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])
  useEffect(() => { if (open) setUnread(0) }, [open])

  const startChat = () => {
    if (!name.trim()) return
    setStep('chat')
    setMsgs([{ id:'greet', text:GREET, from:'bot' }])
  }

  const send = (text?: string) => {
    const m = (text || input).trim()
    if (!m || typing) return
    setInput('')
    const uid = Date.now().toString()
    setMsgs(p => [...p, { id:uid, text:m, from:'user' }])
    setTyping(true)
    setTimeout(() => {
      setMsgs(p => [...p, { id:uid+'r', text:autoReply(m, name), from:'bot' }])
      setTyping(false)
      if (!open) setUnread(u => u+1)
    }, 1200)
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        {!open && unread > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center z-10">{unread}</div>
        )}
        <button onClick={() => setOpen(o => !o)}
          className="w-13 h-13 md:w-14 md:h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110"
          style={{ width:52,height:52,background:'linear-gradient(135deg,#1565c0,#29b6f6)' }}>
          {open ? <X className="w-5 h-5 text-white" /> : <MessageCircle className="w-5 h-5 text-white" />}
        </button>
      </div>

      {open && (
        <div className="fixed bottom-20 right-4 md:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl overflow-hidden shadow-2xl"
             style={{ border:'1px solid var(--border)', background:'var(--bg)' }}>
          {/* Header */}
          <div className="p-4" style={{ background:'linear-gradient(135deg,#0a2463,#1565c0)' }}>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-ck-navy" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Cloudkyo Support</div>
                <div className="text-sky-200 text-xs">Online · Replies in minutes</div>
              </div>
            </div>
          </div>

          {step === 'intro' ? (
            <div className="p-4 space-y-3">
              <p className="text-sm" style={{ color:'var(--muted)' }}>👋 Tell us your name before we chat:</p>
              <input value={name} onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key==='Enter' && startChat()}
                placeholder="Your Name *" className="inp text-sm" />
              <button onClick={startChat} disabled={!name.trim()} className="btn w-full text-sm disabled:opacity-50">Start Chat</button>
            </div>
          ) : (
            <>
              <div className="h-64 overflow-y-auto p-3 space-y-2.5">
                {msgs.map(m => (
                  <div key={m.id} className={`flex gap-2 ${m.from==='user'?'flex-row-reverse':''}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${m.from==='user'?'bg-ck-blue':'bg-ck-light'}`}>
                      {m.from==='user' ? <User className="w-3.5 h-3.5 text-white" /> : <Bot className="w-3.5 h-3.5 text-ck-blue" />}
                    </div>
                    <div className={m.from==='user'?'cb-u':'cb-b'}>
                      {m.text.split('\n').map((l,i) => <p key={i} className="text-xs md:text-sm">{l}</p>)}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-ck-light flex items-center justify-center"><Bot className="w-3.5 h-3.5 text-ck-blue" /></div>
                    <div className="cb-b flex items-center gap-1 px-3 py-2">
                      {[0,150,300].map(d => <span key={d} className="w-1.5 h-1.5 bg-ck-blue rounded-full animate-bounce" style={{animationDelay:`${d}ms`}} />)}
                    </div>
                  </div>
                )}
                <div ref={bottom} />
              </div>

              {msgs.length <= 1 && (
                <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                  {QUICK.map(q => (
                    <button key={q} onClick={() => send(q)}
                      className="px-2.5 py-1 text-xs font-medium rounded-full border hover:border-ck-blue hover:text-ck-blue transition-colors"
                      style={{ borderColor:'var(--border)', color:'var(--muted)' }}>
                      {q}
                    </button>
                  ))}
                </div>
              )}

              <div className="p-3 flex gap-2" style={{ borderTop:'1px solid var(--border)' }}>
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key==='Enter' && send()}
                  placeholder="Type a message..." className="inp flex-1 text-sm py-2" />
                <button onClick={() => send()} disabled={!input.trim()||typing}
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 disabled:opacity-50"
                  style={{ background:'linear-gradient(135deg,#1565c0,#29b6f6)' }}>
                  {typing ? <Loader2 className="w-3.5 h-3.5 text-white animate-spin" /> : <Send className="w-3.5 h-3.5 text-white" />}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
