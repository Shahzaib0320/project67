import Image from 'next/image'

export default function HomePage() {
  return (
    <section className="min-h-screen flex flex-col justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-5xl font-extrabold leading-tight">
            We Build Amazing Digital Experiences
          </h1>
          <p className="text-lg opacity-90">
            Creative agency crafting beautiful websites and apps to grow your business.
          </p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded font-semibold hover:bg-purple-100 transition">
            Get Started
          </button>
        </div>
        <div className="md:w-1/2 relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/pic.jpg"
            alt="Creative Agency Hero"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      </div>
    </section>
  )
}
