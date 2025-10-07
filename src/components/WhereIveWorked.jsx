import React, { useState } from 'react';

// The data is included directly in the component file as requested.
const experienceData = [
  {
    company: 'Second Company',
    title: 'Fullstack Engineer',
    url: '#',
    date: 'October 2021 - Present',
    duties: [
      'Led the successful migration of the frontend of the application to typescript.',
      'Bootstrap in-house projects using Next.js, React.js and Typescript.',
      'Review work done by other members of the team and give suggestions on how to improve the code quality.',
      'Implement Event Sourcing patterns on the messaging platform using Node.js.',
    ],
  },
  {
    company: 'Apex Network',
    title: 'Software Engineer',
    url: '#',
    date: 'January 2020 - October 2021',
    duties: [
      'Developed and maintained web applications using React and Node.js in an agile environment.',
      'Collaborated with designers and product managers to create user-friendly interfaces.',
      'Participated in weekly sprints, stand-ups, and code reviews to ensure high-quality code.',
    ],
  },
  {
    company: 'Oppia Foundation',
    title: 'Frontend Developer',
    url: '#',
    date: 'May 2019 - December 2019',
    duties: [
      'Contributed to a leading open-source educational platform, focusing on the Angular frontend.',
      'Implemented new, critical features and resolved complex bugs to improve user experience.',
      'Authored comprehensive unit and end-to-end tests to maintain application stability and quality.',
    ],
  },
  {
    company: 'Snazzee Interactive',
    title: 'Web Developer Intern',
    url: '#',
    date: 'January 2019 - April 2019',
    duties: [
      'Gained hands-on experience with modern web technologies including HTML, CSS, and JavaScript.',
      'Assisted the development team in building and maintaining client websites.',
      'Learned to work effectively in a professional, collaborative team environment.',
    ],
  },
];


const WorkExperience = () => {
  // Use the index of the first job as the initial state
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="experience" className="px-8 mx-auto py-20 font-sans">

      <div className='lg:flex items-start gap-4'>
        <span className="text-green-400 font-mono text-4xl hidden md:block">02.</span>
        <div className='flex-1'>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-200 mb-8 flex gap-2 items-center">
        <span className="text-green-400 font-mono text-4xl  md:hidden">02.</span>

            Where I've Worked
          </h2>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Tab Buttons - Vertical on desktop, Horizontal on mobile */}
            <div className="flex md:min-w-[400px] flex-row md:flex-col overflow-x-auto md:overflow-x-visible">
              {experienceData.map((job, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`
                px-4 py-3 w-full text-left whitespace-nowrap text-sm
                transition-all duration-300
                font-mono hover:bg-slate-800 hover:text-green-400
                ${activeTab === index
                      ? 'text-green-400 bg-slate-800 border-green-400 md:border-l-2 border-b-2 md:border-b-0'
                      : 'text-slate-400 border-slate-600 md:border-l-2 border-b-2 md:border-b-0'
                    }
              `}
                >
                  {job.company}
                </button>
              ))}
            </div>

            {/* Job Details Panel */}
            <div className="flex-grow">
              {experienceData.length > 0 && (
                <div className="p-2">
                  <h3 className="text-xl font-bold text-slate-200">
                    {experienceData[activeTab].title}
                    <span className="text-green-400">
                      {' '}
                      @{' '}
                      <a href={experienceData[activeTab].url} className="hover:underline">
                        {experienceData[activeTab].company}
                      </a>
                    </span>
                  </h3>
                  <p className="text-slate-400 font-mono text-sm mt-2 mb-4">
                    {experienceData[activeTab].date}
                  </p>
                  <ul className="space-y-3">
                    {experienceData[activeTab].duties.map((duty, index) => (
                      <li key={index} className="flex items-start max-w-[600px]">
                        <span className="text-green-400 mr-3 text-lg">›</span>
                        <p className="text-slate-300 leading-relaxed">{duty}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;