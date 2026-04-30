import Navbar from '../components/Navbar'
import Hero from '../components/Hero'

const Layout = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}

export default Layout