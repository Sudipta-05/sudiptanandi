

import {
  FiExternalLink,
  FiGithub
} from 'react-icons/fi'

import amazon from '../assets/amazon.png'
import tictactoe from '../assets/tictactoe.png'
import currency from '../assets/currency.png'
import itask from '../assets/itask.png'

function Projects() {

  const projects = [
    {
      title: 'Amazon Clone',
      description:
        'A responsive e-commerce website inspired by Amazon, featuring a navigation bar, product categories and shopping sections.',
      image: amazon,
      technologies: ['HTML', 'CSS'],
      live: 'https://amazonclone-kappa-drab.vercel.app/',
      github: 'https://github.com/Sudipta-05/Amazon_Clone',
    },
    {
      title: 'Tic Tac Toe',
      description:
        'A classic Tic Tac Toe game where two players can play together with interactive game cells and a reset option.',
      image: tictactoe,
      technologies: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://tictactoe-ten-zeta-10.vercel.app/',
      github: 'https://github.com/Sudipta-05/Tic_Tac_Toe',
    },
    {
      title: 'Currency Converter',
      description:
        'A currency conversion application that allows users to select currencies and get exchange rates using an API.',
      image: currency,
      technologies: ['HTML', 'CSS', 'JavaScript', 'API'],
      live: 'https://currencyconverter-henna-pi.vercel.app/',
      github: 'https://github.com/Sudipta-05/currency_converter',
    },
    {
      title: 'iTask - Todo App',
      description:
        'A task management application built with React that allows users to add, edit, delete and manage their todos.',
      image: itask,
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Local Storage'],
      live: 'https://itask-todo-app-five.vercel.app/',
      github: 'https://github.com/Sudipta-05/iTask-Todo-App',
    },
  ]

  return (
    <section
      id="projects"
      className="bg-(--projects-bg) text-(--projects-text) px-5 md:px-10 lg:px-16 py-14 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-blue-400 font-semibold tracking-widest uppercase mb-3">
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My Projects
          </h2>

          <p className="text-(--projects-muted) mt-5 max-w-2xl mx-auto">
            Here are some of the projects I have built while learning
            and developing my frontend development skills.
          </p>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-(--projects-card-bg) border border-(--projects-border) rounded-2xl overflow-hidden hover:border-blue-500/50 hover:-translate-y-2 transition-all duration-300 shadow-lg shadow-black/10"
            >

              {/* Project Image */}
              <div className="overflow-hidden h-48 md:h-56 bg-(--projects-image-bg)">
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.title} project built by Sudipta Nandi`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Project Details */}
              <div className="p-5">

                <h3 className="text-(--projects-text) text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-(--projects-muted) leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm text-blue-300 bg-blue-500/10 border border-blue-400/20 px-3 py-1.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex flex-wrap gap-4">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all duration-300 shadow-lg shadow-blue-600/20"
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-(--projects-border) hover:border-blue-400 hover:text-blue-400 text-(--projects-text) font-medium transition-all duration-300"
                  >
                    <FiGithub />
                    GitHub
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
