import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import Technologies from '@/components/sections/Technologies'
import Projects from '@/components/sections/Projects'
import About from '@/components/sections/About'
import Team from '@/components/sections/Team'
import Testimonials from '@/components/sections/Testimonials'
import Blog from '@/components/sections/Blog'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'
import ChatWidget from '@/components/ChatWidget'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Technologies />
      <Projects />
      <About />
      <Team />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  )
}
