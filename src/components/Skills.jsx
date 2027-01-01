
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaGitAlt
} from 'react-icons/fa'

import {
  SiJavascript,
  SiC,
  SiCplusplus,
  SiTailwindcss,
  SiVercel,
  SiGithubcopilot,
  SiPython
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

import { VscVscode } from 'react-icons/vsc'

function Skills() {

  const frontend = [
    { name: 'React', icon: <FaReact />, color: 'text-cyan-400' },
    { name: 'HTML5', icon: <FaHtml5 />, color: 'text-cyan-400' },
    { name: 'CSS3', icon: <FaCss3Alt />, color: 'text-cyan-400' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
  ]

  const languages = [
    { name: 'JavaScript', icon: <SiJavascript />, color: 'text-blue-400' },
    { name: 'C++', icon: <SiCplusplus />, color: 'text-blue-400' },
    { name: 'C', icon: <SiC />, color: 'text-blue-400' },
    { name: 'Python', icon: <SiPython />, color: 'text-blue-400' },
    { name: 'Java', icon: <FaJava />, color: 'text-blue-400' },
  ]

  const tools = [
    { name: 'Git', icon: <FaGitAlt />, color: 'text-blue-400' },
    { name: 'GitHub', icon: <FaGithub />, color: 'text-blue-400' },
    { name: 'GitHub Copilot', icon: <SiGithubcopilot />, color: 'text-blue-400' },
    { name: 'Vercel', icon: <SiVercel />, color: 'text-blue-400' },
    { name: 'VS Code', icon: <VscVscode /> , color: 'text-blue-400' },
  ]

  // Reusable Skill Card
  const SkillCard = ({ title, icon, skills, theme, iconColor, cardHeight }) => {

    return (
      <div
        className={`bg-(--skills-card-bg) border ${theme} rounded-[30px] p-7 md:p-11 ${cardHeight} transition-colors duration-300`}
      >

        {/* Category Heading */}
        <div className="flex items-center gap-4 mb-10">

          <span className={`text-3xl ${iconColor}`}>
            {icon}
          </span>

          <h3 className="text-(--skills-text) text-xl md:text-2xl font-bold">
            {title}
          </h3>

          <span className="text-(--skills-muted) text-sm">
            {String(skills.length).padStart(2, '0')}
          </span>

        </div>

        {/* Individual Skills */}
        <div className="flex flex-wrap gap-4">

          {skills.map((skill) => (

            <div
              key={skill.name}
              className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-(--skills-border) hover:border-cyan-400 hover:bg-blue-500/5 transition-all duration-300"
            >

              <span className={`text-2xl ${skill.color}`}>
                {skill.icon}
              </span>

              <span className="text-(--skills-text) text-base md:text-lg font-semibold whitespace-nowrap">
                {skill.name}
              </span>

            </div>

          ))}

        </div>

      </div>
    )
  }

  return (

    <section
      id="skills"
      className="min-h-screen bg-(--skills-bg) text-(--skills-text) px-6 md:px-12 lg:px-20 py-16 md:py-20 transition-colors duration-300"
    >

      <div className="max-w-375 mx-auto">

        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          My Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">

          {/* Frontend Card */}
          <SkillCard
            title="Frontend"
            icon={<FaReact />}
            skills={frontend}
            theme="border-cyan-400/20"
            iconColor="text-cyan-400"
            cardHeight="min-h-[328px]"
          />

          {/* Languages Card */}
          <SkillCard
            title="Languages"
            icon={<SiJavascript />}
            skills={languages}
            theme="border-blue-500/20"
            iconColor="text-blue-400"
            cardHeight="min-h-[328px]"
          />

          {/* Tools and Platforms Card */}
          <div className="md:col-span-2">

            <SkillCard
              title="Tools & Platforms"
              icon={<FaGithub />}
              skills={tools}
              theme="border-blue-500/20"
              iconColor="text-blue-400"
              cardHeight="min-h-[240px]"
            />

          </div>

        </div>

      </div>

    </section>

  )
}

export default Skills
