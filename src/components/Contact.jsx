

import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )

    window.location.href =
      `mailto:nandisudipta991@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="bg-(--contact-bg) text-(--contact-text) px-5 md:px-10 lg:px-16 py-16 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-400 font-semibold tracking-widest uppercase mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Contact Me
          </h2>

          <p className="text-(--contact-muted) mt-4 max-w-xl mx-auto">
            Have an opportunity or want to connect? Feel free to reach out.
            I'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="space-y-6">

            <h3 className="text-2xl font-bold mb-6">
              Let's Connect
            </h3>

            {/* Email */}
            <a
              href="mailto:nandisudipta991@gmail.com"
              className="flex items-center gap-4 bg-(--contact-card-bg) border border-(--contact-border) rounded-xl p-5 hover:border-blue-400/50 transition-all"
            >
              <span className="text-blue-400 text-2xl">
                <FiMail />
              </span>

              <div>
                <p className="text-(--contact-muted) text-sm">Email</p>
                <p className="text-(--contact-text) break-all">
                  nandisudipta991@gmail.com
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/sudipta-nandi-9425b1345/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-(--contact-card-bg) border border-(--contact-border) rounded-xl p-5 hover:border-blue-400/50 transition-all"
            >
              <span className="text-blue-400 text-2xl">
                <FiLinkedin />
              </span>

              <div>
                <p className="text-(--contact-muted) text-sm">LinkedIn</p>
                <p className="text-(--contact-text)">Connect with me</p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Sudipta-05"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-(--contact-card-bg) border border-(--contact-border) rounded-xl p-5 hover:border-blue-400/50 transition-all"
            >
              <span className="text-blue-400 text-2xl">
                <FiGithub />
              </span>

              <div>
                <p className="text-(--contact-muted) text-sm">GitHub</p>
                <p className="text-(--contact-text)">Explore my projects</p>
              </div>
            </a>

          </div>

          {/* Contact Form */}
          <div className="bg-(--contact-card-bg) border border-(--contact-border) rounded-2xl p-6 md:p-8">

            <h3 className="text-2xl font-bold mb-6">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-(--contact-label) mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-(--contact-input-bg) border border-(--contact-border) rounded-lg px-4 py-3 text-(--contact-text) placeholder:text-(--contact-muted) outline-none focus:border-blue-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-(--contact-label) mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-(--contact-input-bg) border border-(--contact-border) rounded-lg px-4 py-3 text-(--contact-text) placeholder:text-(--contact-muted) outline-none focus:border-blue-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-(--contact-label) mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-(--contact-input-bg) border border-(--contact-border) rounded-lg px-4 py-3 text-(--contact-text) placeholder:text-(--contact-muted) outline-none focus:border-blue-400 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-lg shadow-blue-600/20"
              >
                <FiSend />
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
