import shaare from '../../assets/Primary Logo White 1.png'
import intrapair from '../../assets/logo-dark.svg'

const experiences = [
  {
    period: "October 2024 - Present",
    company: "Shaaré",
    role: "Frontend Developer",
    logo: shaare,
    logoBackground: 'bg-zinc-900',
    tags: ["Tech & Innovation", "Service Provider"],
    description: [
      "Build and maintain Shaaré’s responsive web applications with React, Next.js, TypeScript, and Tailwind CSS, from the booking flow to customer accounts.",
      "Integrated Paystack payment initialization and verification, connecting the booking flow to backend APIs so customers can pay online.",
      "Engineered multi-step booking forms with the React Context API, so customers keep their answers as they move between steps.",
      "Added Google Places Autocomplete to make address entry faster and more accurate."
    ]
  },
  {
    period: "October 2023 - August 2024",
    company: "Intrapair Technologies Limited",
    role: "Frontend Developer",
    logo: intrapair,
    logoBackground: 'bg-white',
    tags: ["Software Development", "Tech & Innovation", "Healthcare IT"],
    description: [
      "Developed responsive application features with React and TypeScript, working with designers and backend engineers to turn product requirements into working interfaces.",
      "Built reusable components that reduced duplicated work and kept the interface consistent across features.",
      "Used code splitting and lazy loading to cut unnecessary JavaScript on first load and make the application more responsive."
    ]
  }
];

const ExperienceTimeline = () => {
  return (
    <div className="mt-20">
      {/* Timeline */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative">
          {/* Timeline Line - Hidden on mobile */}
          <div className="hidden lg:block absolute left-[100px] top-0 bottom-0 w-0.5 bg-current/20"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className="mb-16 flex flex-col lg:flex-row gap-4 lg:gap-8">
              {/* Date Badge */}
              <div className="relative z-10">
                <div className="bg-white text-black px-4 py-2 rounded-full font-semibold whitespace-nowrap text-sm w-fit">
                  {exp.period}
                </div>
              </div>
              
              {/* Content Card */}
              <div className="flex-1 flex flex-col lg:flex-row gap-6 lg:gap-0">
                {/* Logo */}
                <div className="border rounded-lg h-fit w-full lg:w-[400px] p-5">
                  <div className="flex items-center justify-center">
                    <img src={exp.logo} alt={`${exp.company} logo`} className={`w-fit rounded-md p-3 ${exp.logoBackground}`} />
                  </div>
                  {/* Tags */}
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    {exp.tags.map((tag, i) => (
                      <span key={i} className="bg-white text-black px-3 py-1 rounded-full text-sm font-medium text-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Description */}
                <div className="flex-1 lg:pl-10">
                  <h2 className="text-3xl font-bold mb-2">{exp.company}</h2>
                  <h3 className="text-xl mb-6 text-[var(--site-muted)]">{exp.role}</h3>
                  <ul className="list-disc space-y-3 pl-5 text-[var(--site-muted)] leading-relaxed">
                    {exp.description.map((para, i) => (
                      <li key={i}>{para}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceTimeline;