'use client'
import { useState } from 'react'
import { Clock, Heart, BookOpen } from 'lucide-react'

const posts = [
  { id:'1', title:'How We Reduced Cloud Costs by $2M for a Unicorn Startup', excerpt:'A deep dive into how Cloudkyo reduced cloud infrastructure spend through intelligent architecture redesign and right-sizing strategies.', cat:'Case Study', catColor:'#92400e', catBg:'#fef3c7', emoji:'💰', readTime:8, likes:87, grad:'linear-gradient(135deg,#0a2463,#1565c0 60%,#29b6f6)' },
  { id:'2', title:'Kubernetes vs Docker Swarm: Which to Choose in 2024',         excerpt:'A practical comparison of the two leading container orchestration platforms to help you make the right choice for your team.',                 cat:'DevOps',       catColor:'#1e40af', catBg:'#dbeafe', emoji:'⚙️', readTime:6, likes:54, grad:'linear-gradient(135deg,#1e3a8a,#2563eb)' },
  { id:'3', title:'Azure DevOps Pipeline: Complete CI/CD Setup Guide',            excerpt:'Step-by-step guide to setting up a professional CI/CD pipeline on Azure DevOps with automated testing and production deployments.',         cat:'DevOps',       catColor:'#1e40af', catBg:'#dbeafe', emoji:'🔧', readTime:10, likes:143, grad:'linear-gradient(135deg,#1565c0,#0369a1)' },
  { id:'4', title:'Terraform Best Practices for Production Infrastructure',       excerpt:'How to structure your Terraform code for large-scale, multi-environment production deployments with state management.',                        cat:'Infrastructure',catColor:'#166534', catBg:'#dcfce7', emoji:'🏗️', readTime:7, likes:41, grad:'linear-gradient(135deg,#0f4c81,#1565c0)' },
]

export default function Blog() {
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const [counts, setCounts] = useState<Record<string,number>>(Object.fromEntries(posts.map(p=>[p.id,p.likes])))

  const like = (id: string) => {
    if (liked.has(id)) return
    setLiked(prev => new Set(Array.from(prev).concat(id)))
    setCounts(prev => ({ ...prev, [id]: prev[id]+1 }))
  }

  const [featured, ...rest] = posts

  return (
    <section id="blog" className="sp" style={{ background:'var(--bg-soft)' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><BookOpen className="w-3 h-3" />Knowledge Hub</span>
          <h2 className="stitle">Cloud & Tech Insights</h2>
          <p className="text-sm md:text-lg max-w-xl mx-auto" style={{ color:'var(--muted)' }}>
            Practical guides and deep-dives from our engineering team.
          </p>
          <div className="div"><div className="dline" /></div>
        </div>

        {/* Featured - NO "Read Article" link */}
        <div className="rounded-3xl overflow-hidden mb-6 md:mb-8 group cursor-default"
             style={{ background:'#fff', border:'1.5px solid #e2e8f0', boxShadow:'0 4px 24px rgba(0,0,0,0.06)' }}>
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 relative h-48 md:h-auto flex items-center justify-center"
                 style={{ background:featured.grad }}>
              <div className="text-7xl md:text-8xl">{featured.emoji}</div>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ background:featured.catBg, color:featured.catColor }}>{featured.cat}</span>
              </div>
            </div>
            <div className="md:col-span-3 p-6 md:p-10 flex flex-col justify-center">
              <h3 className="text-xl md:text-3xl font-bold mb-3 leading-snug"
                  style={{ color:'#0a2463', fontFamily:'Playfair Display,serif' }}>
                {featured.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color:'#64748b' }}>{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs" style={{ color:'#94a3b8' }}>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{featured.readTime} min read</span>
                <button onClick={() => like(featured.id)}
                  className={`flex items-center gap-1 transition-colors ${liked.has(featured.id)?'text-red-500':'hover:text-red-400'}`}>
                  <Heart className={`w-3.5 h-3.5 ${liked.has(featured.id)?'fill-red-500':''}`} />{counts[featured.id]}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid - NO "Read Article" */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
          {rest.map(p => (
            <div key={p.id}
              className="rounded-3xl overflow-hidden group cursor-default transition-all duration-300"
              style={{ background:'#fff', border:'1.5px solid #e2e8f0', boxShadow:'0 2px 12px rgba(0,0,0,0.05)' }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='0 16px 48px rgba(21,101,192,0.12)' }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.05)' }}>
              <div className="h-40 md:h-44 flex items-center justify-center relative" style={{ background:p.grad }}>
                <div className="text-5xl md:text-6xl">{p.emoji}</div>
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background:p.catBg, color:p.catColor }}>{p.cat}</span>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-bold text-sm md:text-base leading-snug mb-3 group-hover:text-ck-blue transition-colors"
                    style={{ color:'#0a2463' }}>
                  {p.title}
                </h3>
                <p className="text-xs leading-relaxed mb-4 line-clamp-2" style={{ color:'#64748b' }}>{p.excerpt}</p>
                <div className="flex items-center justify-between text-xs" style={{ color:'#94a3b8' }}>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{p.readTime} min</span>
                  <button onClick={() => like(p.id)}
                    className={`flex items-center gap-1 transition-colors ${liked.has(p.id)?'text-red-500':'hover:text-red-400'}`}>
                    <Heart className={`w-3 h-3 ${liked.has(p.id)?'fill-red-500':''}`} />{counts[p.id]}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
