'use client'
import Image from 'next/image'
import { Users } from 'lucide-react'

const team = [
  {
    name: 'Dasari Sivarama Krishna',
    role: 'Director',
    photo: '/team/sivarama-krishna.png',
    pos: '50% 20%',
  },
  {
    name: 'Ganjishetty Srinivas Rao',
    role: 'Director',
    photo: '/team/srinivas-rao.png',
    pos: '50% 35%',
  },
]

export default function Team() {
  return (
    <section id="team" className="sp" style={{ background:'#f0f7ff' }}>
      <div className="mx">
        <div className="text-center">
          <span className="slabel"><Users className="w-3 h-3" />Our Leadership</span>
          <h2 className="stitle">Meet Our Directors</h2>
          <p className="text-sm md:text-lg max-w-xl mx-auto" style={{ color:'#64748b' }}>
            Experienced leaders driving Cloudkyo&apos;s vision of affordable, premium cloud services.
          </p>
          <div className="div"><div className="dline" /></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 max-w-2xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="flex flex-col items-center text-center">

              {/* Photo circle */}
              <div style={{
                width:'200px', height:'200px', borderRadius:'50%',
                padding:'4px', background:'linear-gradient(135deg,#1565c0,#29b6f6)',
                marginBottom:'1.25rem', flexShrink:0,
              }}>
                <div style={{
                  width:'100%', height:'100%', borderRadius:'50%',
                  overflow:'hidden', background:'#fff', position:'relative',
                }}>
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    style={{ objectFit:'cover', objectPosition: member.pos }}
                  />
                </div>
              </div>

              {/* Card — Name top, Director bottom, NO bio, NO LinkedIn */}
              <div style={{
                width:'100%', background:'#fff',
                border:'1.5px solid #bfdbfe', borderRadius:'1rem',
                padding:'1.25rem 1.5rem',
                boxShadow:'0 4px 20px rgba(21,101,192,0.10)',
                transition:'all 0.3s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow='0 12px 40px rgba(21,101,192,0.18)'; e.currentTarget.style.transform='translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow='0 4px 20px rgba(21,101,192,0.10)'; e.currentTarget.style.transform='translateY(0)' }}>
                <h3 style={{ color:'#0a2463', fontFamily:'Playfair Display,serif', fontSize:'1.15rem', fontWeight:700, marginBottom:'0.5rem' }}>
                  {member.name}
                </h3>
                <span style={{
                  display:'inline-block', padding:'0.25rem 1rem', borderRadius:'9999px',
                  fontSize:'0.75rem', fontWeight:700,
                  background:'linear-gradient(135deg,#1565c0,#29b6f6)', color:'#fff',
                }}>
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
