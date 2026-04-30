const Hero = () => {
  return (
    <section id="hero" className="pt-16 min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Tu Nombre</h1>
        <p className="text-xl md:text-2xl mb-8">Tu Slogan Aquí</p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300">Call to Action</button>
      </div>
    </section>
  )
}

export default Hero