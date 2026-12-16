


import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="bg-(--footer-bg) text-(--footer-text) border-t border-(--footer-border) px-6 md:px-12 py-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        {/* Logo - Left */}
        <a href="#home" className="text-2xl font-bold shrink-0">
          Sudipta<span className="text-blue-500">.</span>
        </a>

        {/* Copyright - Middle */}
        <div className="text-center">
          <p className="text-(--footer-muted) text-sm">
            © {new Date().getFullYear()} Sudipta Nandi. All Rights Reserved.
          </p>

          <p className="text-(--footer-muted) text-xs mt-2">
            Designed & Built with React and Tailwind CSS.
          </p>
        </div>

        {/* Social Links - Right */}
        <div className="flex items-center gap-5 shrink-0">

          <a
            href="https://github.com/Sudipta-05"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-(--footer-muted) text-xl hover:text-blue-400 transition"
          >
            <FiGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/sudipta-nandi-9425b1345/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-(--footer-muted) text-xl hover:text-blue-400 transition"
          >
            <FiLinkedin />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-500 transition"
          >
            <FiArrowUp />
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
