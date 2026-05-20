import Link from 'next/link'
import { ArrowLeft, BookOpen } from 'lucide-react'

export default function BlogPage() {
  return (
    <main style={{ background:'var(--bg-soft)', minHeight:'100vh' }}>
      <div className="mx sp">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-ck-blue hover:gap-3 transition-all mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <span className="slabel"><BookOpen className="w-3 h-3" />Knowledge Hub</span>
        <h1 className="stitle">Cloud & Tech Insights</h1>
        <p style={{ color:'var(--muted)' }} className="text-lg mb-12">Practical guides from our engineering team.</p>
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold mb-3" style={{ color:'var(--text)', fontFamily:'Playfair Display,serif' }}>Full blog coming soon</h2>
          <p style={{ color:'var(--muted)' }} className="mb-6">Articles are shown on the homepage. Full blog with individual post pages coming soon.</p>
          <Link href="/" className="btn inline-flex">← Back to Home</Link>
        </div>
      </div>
    </main>
  )
}
