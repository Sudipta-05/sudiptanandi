

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-(--about-bg) text-(--text-primary) px-6 md:px-12 lg:px-20 py-24 flex items-center transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto w-full">

        <div className="text-center mb-16">
          <p className="text-blue-500 mb-3 tracking-widest uppercase">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-blue-500">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-2xl md:text-3xl font-semibold mb-6">
              Passionate about building web experiences
            </h3>

            <p className="text-(--text-muted) leading-relaxed mb-5">
              Hello! I'm a Computer Science and Engineering student
              with a strong interest in frontend development.
              I enjoy creating modern, responsive and user-friendly
              websites using HTML, CSS, JavaScript, React and Tailwind CSS.
            </p>

            <p className="text-(--text-muted) leading-relaxed mb-8">
              I'm continuously improving my development skills
              by building projects and learning new technologies.
              My goal is to start my career as a Frontend Developer
              and contribute to real-world projects.
            </p>

            <a
              href="#contact"
              className="inline-block px-7 py-3 rounded-full bg-linear-to-r from-blue-500 to-cyan-400 text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-blue-500/30"
            >
              Let's Connect
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div className="p-7 rounded-2xl bg-(--card-bg) border border-blue-500/20 hover:border-blue-400 transition-all">
              <h3 className="text-blue-500 text-3xl font-bold mb-3">
                4th Year
              </h3>
              <p className="text-(--text-secondary)">
                B.Tech in Computer Science
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-(--card-bg) border border-blue-500/20 hover:border-blue-400 transition-all">
              <h3 className="text-blue-500 text-3xl font-bold mb-3">
                React
              </h3>
              <p className="text-(--text-secondary)">
                Frontend Development
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-(--card-bg) border border-blue-500/20 hover:border-blue-400 transition-all sm:col-span-2">
              <h3 className="text-blue-500 text-3xl font-bold mb-3">
                Always Learning
              </h3>
              <p className="text-(--text-secondary)">
                Exploring modern technologies and building
                practical projects.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
