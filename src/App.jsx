import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import Rooms from './components/Rooms'
import Facilities from './components/Facilities'
import WhyChoose from './components/WhyChoose'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <Rooms />
        <Facilities />
        <WhyChoose />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}