
import profile from '../assets/profile.jpeg'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-(--home-bg) flex items-center pt-24 px-6 md:px-12 lg:px-20 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* Left Content */}

        <div className="text-center md:text-left">

          <p className="text-blue-500 text-sm md:text-base mb-4 tracking-wider">
            Hello! I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-(--text-primary) leading-tight mb-6 font-serif">
            Sudipta Nandi
            <span className="block text-blue-500 text-4xl">
              Frontend Developer
            </span>
          </h1>

          <p className="text-(--text-muted) text-base md:text-lg max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
            Passionate about creating beautiful, user-friendly and
            responsive web experiences using modern frontend technologies.
          </p>


          {/* Buttons and Social Links */}

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">

            {/* Download Resume Button */}
            <a
              href="/Sudipta_Nandi_Resume.pdf"
              download="Sudipta_Nandi_Resume.pdf"
              className="px-8 py-4 rounded-full bg-linear-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/30 hover:scale-105 transition-all duration-300"
            >
              Download My Resume
            </a>

            {/* View My Work Button */}
            <a
              href="#projects"
              className="px-7 py-3 rounded-full border border-blue-400/60 text-(--text-primary) hover:bg-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              View My Work
            </a>

            {/* GitHub and LinkedIn */}
            <div className="flex items-center gap-5 text-3xl text-gray-400">
              <a
                href="https://github.com/Sudipta-05"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sudipta-nandi-9425b1345/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            </div>

          </div>






        </div>

        {/* Right Profile Image */}

        <div className="flex justify-center md:justify-end">

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-100 lg:h-100 rounded-3xl p-1 bg-linear-to-br from-blue-400 via-blue-600 to-cyan-400 shadow-[0_0_35px_rgba(37,99,235,0.5)]">

            <div className="w-full h-full rounded-3xl overflow-hidden bg-(--image-bg)">

              <img
                src={profile}
                alt="Frontend Developer"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Home
