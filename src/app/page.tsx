"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-800 text-white font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-blue-900 shadow-md">
        <h1 className="text-3xl font-extrabold tracking-wide text-yellow-400">
          Police Portal
        </h1>
        <nav className="flex gap-8 text-lg font-medium">
          <a href="#home" className="hover:text-yellow-400">Home</a>
          <a href="#about" className="hover:text-yellow-400">About</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>

      {/* Hero Section with one image */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-blue-900 via-gray-900 to-black"
      >
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Serving & Protecting <span className="text-yellow-400">You</span>
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Welcome to the official Police Department portal. Stay informed,
            access essential services, and connect with us to ensure a safer
            community.
          </p>
          <button className="px-8 py-3 bg-yellow-500 text-black rounded-full font-semibold text-lg shadow-lg hover:bg-yellow-400 transition">
            Report an Incident
          </button>
        </div>
        {/* Single Image Option */}
        <div className="mt-10 md:mt-0">
          <img
            src="/police.jpg"
            alt="Police Hero"
            className="rounded-2xl shadow-lg w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="px-10 py-20 bg-gray-900 text-center">
        <h3 className="text-4xl font-bold mb-8 text-yellow-400">About Us</h3>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          The Police Department is committed to maintaining peace, enforcing
          laws, and building trust within the community. With advanced training
          and modern technology, we work 24/7 to protect citizens and ensure
          justice.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-10 py-20 bg-gradient-to-r from-blue-900 to-black text-center">
        <h3 className="text-4xl font-bold mb-8 text-yellow-400">Contact Us</h3>
        <p className="mb-4">📍 Islamabad, Pakistan</p>
        <p className="mb-4">📧 police-support@gov.pk</p>
        <p>📞 15 (Emergency Helpline)</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-black text-gray-500">
        © 2025 Police Department. All Rights Reserved.
      </footer>
    </main>
  );
}
