

import { FiBookOpen, FiAward } from 'react-icons/fi'
import { FaSchool } from 'react-icons/fa'

function Education() {
  const education = [
    {
      icon: <FiBookOpen />,
      title: 'Bachelor of Technology (B.Tech)',
      course: 'Computer Science and Engineering',
      institution: 'Greater Kolkata College of Engineering and Management',
      board: 'MAKAUT',
      result: 'CGPA: 7.99 / 10',
      year: 'Currently Pursuing – 4th Year',
    },
    {
      icon: <FiAward />,
      title: 'Higher Secondary (Class 12)',
      course: 'Higher Secondary Education',
      institution: 'West Bengal Council of Higher Secondary Education',
      board: 'WBCHSE',
      result: 'Percentage: 71.8%',
      year: '2023',
    },
    {
      icon: <FaSchool />,
      title: 'Secondary (Class 10)',
      course: 'Secondary Education',
      institution: 'West Bengal Board of Secondary Education',
      board: 'WBBSE',
      result: 'Percentage: 85.7%',
      year: '2021',
    },
  ]

  return (
    <section
      id="education"
      className="bg-(--education-bg) text-(--education-text) px-5 md:px-10 lg:px-16 py-16 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-400 font-semibold tracking-widest uppercase mb-3">
            My Academic Background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Education
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 gap-5">

          {education.map((item, index) => (
            <div
              key={index}
              className="bg-(--education-card-bg) border border-blue-500/20 rounded-2xl p-6 hover:border-blue-400/50 transition-all duration-300"
            >
              <div className="flex items-start gap-5">

                {/* Icon */}
                <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 text-2xl">
                  {item.icon}
                </div>

                {/* Details */}
                <div className="flex-1">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-(--education-text) text-xl font-bold">
                      {item.title}
                    </h3>

                    <span className="text-sm text-blue-400 font-semibold">
                      {item.year}
                    </span>
                  </div>

                  <p className="text-blue-400 font-medium mt-2">
                    {item.course}
                  </p>

                  <p className="text-(--education-muted) mt-2">
                    {item.institution}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <span className="text-sm text-(--education-secondary) bg-(--education-card-bg) px-3 py-1.5 rounded-lg">
                      {item.board}
                    </span>

                    <span className="text-sm text-green-500 bg-green-400/10 px-3 py-1.5 rounded-lg">
                      {item.result}
                    </span>
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Education
