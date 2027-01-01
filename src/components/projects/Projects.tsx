import { useState, useEffect } from 'react'
import playbet from '../../assets/optimized/playbet.jpg'
import shaare from '../../assets/optimized/shaare-booking.jpg'
import flexa from '../../assets/optimized/flexa.jpg'
import posh from '../../assets/optimized/poshpace.jpg'
import digicon from '../../assets/optimized/digicon.jpg'
import tmr from '../../assets/optimized/tmr.jpg'
import doctorImage from '../../assets/optimized/healthmate-doctor-1.jpg'
import hospitalImage from '../../assets/optimized/healthmate-hospital-1.jpg'
import doctorImage2 from '../../assets/optimized/healthmate-doctor-2.jpg'
import doctorImage3 from '../../assets/optimized/healthmate-doctor-3.jpg'
import doctorImage4 from '../../assets/optimized/healthmate-doctor-4.jpg'
import hospitalImage2 from '../../assets/optimized/healthmate-hospital-2.jpg'
import hospitalImage3 from '../../assets/optimized/healthmate-hospital-3.jpg'
import hospitalImage4 from '../../assets/optimized/healthmate-hospital-4.jpg'
import hospitalImage5 from '../../assets/optimized/healthmate-hospital-5.jpg'
import patientImage from '../../assets/optimized/healthmate-patient.jpg'
import mi18 from '../../assets/optimized/mi86.jpg'
import { ArrowUpRight, Github } from 'lucide-react'
import mi86Logo from '../../assets/ICON.svg'
import shaareLogo from '../../assets/Primary Logo Coloured copy 1.svg'
import healthmateLogo from '../../assets/Group 19156.svg'
import playbetLogo from '../../assets/Layer_1.svg'
import digiconLogo from '../../assets/DIGICON.svg'
import poshPaceLogo from '../../assets/PoshPace.svg'
import shaareLandingPage from '../../assets/optimized/shaare-landing.jpg'
import shaareUserAccountPage from '../../assets/optimized/shaare-account.jpg'


// TypeScript interfaces
type ProjectDescription = string | (string | string[])[]

interface Project {
  img: string
  logo?: { src: string; darkBackground?: boolean }
  title: string
  description: ProjectDescription
  technologies: string[]
  liveLink: string
  githubLink?: string
  images?: string[]
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const projects: Project[] = [
    {
      img: mi18,
      logo: { src: mi86Logo },
      title: 'MI86',
      description: [
        'MI86 (MadeIn86) is a modern business technology consultancy website designed to help organizations improve operational efficiency through workflow automation, systems integration, business intelligence, and practical AI solutions. The platform showcases the company’s services, expertise, and solutions through a professional, responsive, and engaging digital experience.',

        'As a Frontend Developer, I contributed to building a modern, responsive interface that communicates the company’s services and value proposition. The website features interactive service sections, an operational readiness assessment, an ROI calculator, resource pages, and clear navigation designed to improve user engagement and encourage potential clients to explore the company’s solutions.',

        [
          'Modern, responsive, and user-friendly interface',
          'Interactive operational readiness assessment',
          'ROI calculator for evaluating potential business value',
          'Dynamic service sections and engaging UI components',
          'Resources and business insights section',
          'Optimized navigation and clear calls to action'
        ]
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS'
      ],
      liveLink: 'https://miscellaneous-mi86-website-hxtzgb-b90d36-178-104-15-202.sslip.io/',
      images: [mi18]
    },
    {
      img: shaareLandingPage,
      logo: { src: shaareLogo },
      title: 'Shaare Website Landing Page',
      description: [
        'Shaare’s website is the public face of a cleaning service brand built around one promise: “Get the sparkle without the sweat.” It introduces the company to new visitors and guides them from learning about the service to booking a cleaning.',
        'As a Frontend Developer, I worked with UI/UX designers to turn the brand’s visual identity into a responsive marketing site, with a full-screen hero, simple navigation, and a booking button that is easy to find.',
        [
          'Full-screen hero with a clear brand message',
          'Navigation to the About Us, Pricing, and Blog pages',
          'Prominent “Book Now” call to action',
          'Responsive layout across screen sizes'
        ]
      ],
      technologies: ['Svelte', 'TypeScript', 'Tailwind CSS'],
      liveLink: 'https://www.getshaare.com/',
      images: [shaareLandingPage]
    },
    {
      img: shaareUserAccountPage,
      logo: { src: shaareLogo },
      title: 'Shaare User Account Page',
      description: [
        'Shaare’s user account area gives customers a personal space on the cleaning service platform, starting with a simple, branded flow for signing in, creating an account, or recovering a password.',
        'As a Frontend Developer, I built the account interface from the UI/UX designs and worked with backend developers to connect it to the platform’s authentication.',
        [
          'Email and password login',
          'Account creation for new customers',
          'Forgotten password recovery',
          'Show and hide password control',
          'Clean, responsive forms in Shaare’s brand style'
        ]
      ],
      technologies: ['Next.js', 'TypeScript', 'Context-API', 'Tailwind CSS'],
      liveLink: 'https://book.getshaare.com/user/auth/login',
      images: [shaareUserAccountPage]
    },
    {
      img: shaare,
      logo: { src: shaareLogo },
      title: 'Shaare Booking Page',
      description: [
        'Shaare’s booking page lets customers book and pay for a cleaning online, either for themselves or as a gift for a loved one.',
        'As a Frontend Developer, I worked with backend developers and UI/UX designers to build the booking flow, integrating Google Autocomplete for quicker address entry and Paystack for secure payment.',
        [
          'Separate paths for personal and gift bookings',
          'Google Autocomplete for location input',
          'Secure online payment using Paystack',
          'Dynamic booking flow with real-time updates',
          'Responsive, user-friendly interface'
        ]
      ],
      technologies: ['Next.js', 'TypeScript', 'Context-API', 'Paystack API', 'Google Maps API', 'Tailwind CSS'],
      liveLink: 'https://book.getshaare.com/booking',
      images: [shaare]
    },
    {
      img: patientImage,
      logo: { src: healthmateLogo },
      title: 'Healthmate - Patient Interface ',
      description: [
        'HealthMate’s Patient Interface is a telemedicine platform designed to make healthcare more accessible, allowing patients to book appointments, consult doctors, and track their health in one place.',
        'The platform simplifies access to healthcare by enabling patients to check doctor availability, schedule video, audio, or in-person consultations, receive appointment notifications, and communicate with doctors through a built-in chat system.',
        'As a Full-Stack Developer, I focused on building a seamless patient experience, integrating appointment booking, payments, real-time communication, and health-tracking features.',
        [
          'Responsive and intuitive patient dashboard UI',
          'Doctor discovery and appointment booking',
          'Video, audio, and in-person consultations',
          'Real-time patient-doctor messaging',
          'Secure payment integration',
          'Health tracking and appointment management'
        ]
      ],
      technologies: ['Next.js', 'TypeScript', 'Agora', 'Paystack API', 'Tailwind CSS'],
      liveLink: 'https://www.healthmatepatient.com/',
      images: [patientImage]
    }, 
    {
      img: hospitalImage,
      logo: { src: healthmateLogo },
      title: 'Healthmate - Hospital Interface',
      description: [
        'Healthmate’s Hospital Interface is a centralized administrative platform designed to help healthcare institutions manage doctors, oversee patient appointments, monitor consultations, and coordinate hospital operations from a single dashboard.',

        'The platform streamlines hospital workflows by providing visibility into doctor availability, appointment requests, consultation statuses, and payment activities. It enables hospital administrators to manage healthcare professionals and monitor patient-doctor interactions efficiently.',

        'As a Frontend Developer, I focused on developing a responsive administrative dashboard, implementing intuitive navigation, integrating REST APIs, and building interactive interfaces for managing doctors, appointments, and hospital operations.',

        [
          'Responsive hospital administration dashboard',
          'Doctor management and availability monitoring',
          'Appointment monitoring and status tracking',
          'Consultation and patient record oversight',
          'Payment activity monitoring',
          'REST API integration and dynamic data management',
        ],
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'Context API',
        'Tailwind CSS',
      ],
      liveLink: 'https://healthmate-admin-app.netlify.app/',
      images: [
        hospitalImage,
        hospitalImage2,
        hospitalImage3,
        hospitalImage4,
        hospitalImage5,
      ],
    },
    {
      img: doctorImage,
      logo: { src: healthmateLogo },
      title: 'Healthmate - Doctor Interface',
      description: [
        'Healthmate’s Doctor Interface is a dedicated clinical dashboard designed to help healthcare professionals manage patient appointments, conduct consultations, access patient information, and communicate with patients from a centralized platform.',

        'The platform simplifies clinical workflows by allowing doctors to review and approve appointment requests, manage upcoming and completed consultations, communicate with patients through real-time messaging, and conduct video, audio, or in-person consultations.',

        'As a Frontend Developer, I focused on building a responsive and intuitive dashboard, integrating appointment management workflows, real-time communication, and consultation features to create a seamless experience for healthcare professionals.',

        [
          'Responsive doctor dashboard and profile management',
          'Appointment requests, approvals, and status management',
          'Video, audio, and in-person consultation workflows',
          'Real-time patient-doctor messaging',
          'Patient records and consultation history',
          'Prescription and consultation note management',
        ],
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'Context API',
        'Tailwind CSS',
        'Agora'
      ],
      liveLink: 'https://doctor.healthmatepatient.com/',
      images: [
        doctorImage,
        doctorImage2,
        doctorImage3,
        doctorImage4,
      ],
    },
    {
      img: playbet,
      logo: { src: playbetLogo, darkBackground: true },
      title: 'PlayBet',
      description: [
        'PlayBet is a web platform that allows users to register their teams for various competitions, track live progress, and communicate seamlessly with teammates in real time.',
        'As a Frontend Developer, I built the user interface and integrated real-time features using WebSocket communication, enabling instant updates and in-app messaging between players.',
        ['Team registration and competition management', 'Real-time updates on match progress', 'Live chat powered by WebSocket', 'Responsive interface for players and organizers']
      ],
      technologies: ['React', 'WebSocket', 'API Integration', 'Tailwind CSS'],
      liveLink: 'https://dashboard.playbeta.co/',
      images: [playbet]
    },
    {
      img: tmr,
      title: 'TMR Health Care',
      description: [
        'TMR Health Care is a multi-interface web platform designed to streamline healthcare operations for patients, doctors, and pharmacists.',
        'As a Frontend Developer, I built responsive interfaces for each user type, integrating real-time data and secure workflows.',
        ['Multi-interface platform for all user types', 'Appointment booking and scheduling', 'Pharmacy access management', 'Secure and user-friendly interface']
      ],
      technologies: ['Next.js', 'TypeScript', 'Zustand', 'Tailwind CSS'],
      liveLink: 'https://tmrhealthcare.com',
      images: [tmr]
    },
    {
      img: digicon,
      logo: { src: digiconLogo, darkBackground: true },
      title: 'Digicon',
      description: [
        'Digicon is an online marketplace for gadgets, designed to provide a seamless shopping experience for users.',
        'As a Frontend Developer, I built the user interface and implemented product listing, filtering, and checkout flows.',
        ['Product catalog with filtering', 'Secure checkout and payments', 'Responsive design', 'Seamless shopping experience']
      ],
      technologies: ['React', 'API Integration', 'TypeScript', 'Tailwind CSS'],
      liveLink: 'https://digiconsolutions.netlify.app/admin/',
      images: [digicon]
    },
    {
      img: posh,
      logo: { src: poshPaceLogo },
      title: 'PoshPace',
      description: [
        'PoshPace is an online marketplace for fashion and apparel, designed to provide a seamless shopping experience.',
        'As a Frontend Developer, I built the user interface and implemented key features such as product listing, filtering, wishlist, and shopping cart functionality.',
        ['Product catalog with search and filtering', 'Wishlist and cart management', 'Secure payment with Stripe', 'Responsive fashion shopping interface']
      ],
      technologies: ['React', 'Redux', 'TypeScript', 'Tailwind CSS'],
      liveLink: 'https://e-commerce-ruddy-rho.vercel.app/',
      images: [posh]
    },
    {
      img: flexa,
      title: 'Flexa',
      description: 'Flexa, your premier financial companion, is the forefront online savings and investing platform in Nigeria. Over the past years, our community has preserved and invested billions of Naira.',
      technologies: ['React', 'JavaScript'],
      liveLink: 'https://finance--psi.vercel.app/',
      images: [flexa]
    },
  ]

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    if (selectedProject) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

  const openModal = (project: Project) => {
    setSelectedProject(project)
  }

  const closeModal = () => {
    setSelectedProject(null)
  }

  const renderDescription = (description: ProjectDescription) => {
    if (typeof description === 'string') {
      return <p className='text-sm leading-relaxed text-gray-300 sm:text-base'>{description}</p>
    }
    
    if (Array.isArray(description)) {
      return (
        <div className='space-y-4'>
          {description.map((item, index) => {
            if (typeof item === 'string') {
              return <p key={index} className='text-sm leading-relaxed text-gray-300 sm:text-base'>{item}</p>
            }
            if (Array.isArray(item)) {
              return (
                <ul key={index} className='space-y-2 ml-4'>
                  {item.map((feature, featureIndex) => (
                    <li key={featureIndex} className='flex items-start text-sm leading-relaxed text-gray-300 sm:text-base'>
                      <span className='text-blue-400 mr-2 mt-1'>•</span>
                      <span>{feature.replace(/^-\s*/, '')}</span>
                    </li>
                  ))}
                </ul>
              )
            }
            return null
          })}
        </div>
      )
    }
    
    return null
  }

  return (
    <>
    <main className='relative min-h-screen px-5 pt-10 pb-24 sm:px-8 sm:pt-16'>
      <div className='mx-auto max-w-4xl'>
        <header className='projects-enter mb-10 sm:mb-14'>
          <h1 className='text-3xl font-bold tracking-tight sm:text-4xl'>Projects</h1>
          <p className='mt-3 max-w-xl text-base leading-relaxed text-[var(--site-muted)] sm:text-lg'>
            A collection of the products, websites, and web apps I have helped build.
          </p>
          <a
            href='https://github.com/GbollySckoky'
            target='_blank'
            rel='noopener noreferrer'
            className='mt-6 inline-flex items-center gap-2 rounded-lg border border-current/20 px-4 py-2 text-sm font-medium text-[var(--site-muted)] transition-colors hover:border-current/40 hover:bg-current/5 hover:text-[var(--site-text)] focus-visible:outline-2 focus-visible:outline-offset-4'
          >
            <Github size={17} aria-hidden='true' />
            GitHub
          </a>
        </header>

        {[
          { title: 'Selected work', projects: projects.slice(0, 7) },
          { title: 'More projects', projects: projects.slice(7) },
        ].map((section, sectionIndex) => (
          <section key={section.title} className='mb-12 last:mb-0 sm:mb-16'>
            <h2
              className='projects-enter mb-3 text-xl font-semibold tracking-tight sm:text-2xl'
              style={{ animationDelay: `${100 + sectionIndex * 140}ms` }}
            >
              {section.title}
            </h2>
            <ul className='grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3'>
              {section.projects.map((project, index) => (
                <li
                  key={project.title}
                  className='projects-enter group relative rounded-xl border border-transparent transition-colors hover:border-current/10 hover:bg-current/5 focus-within:border-current/10 focus-within:bg-current/5'
                  style={{ animationDelay: `${160 + sectionIndex * 140 + index * 55}ms` }}
                >
                  <button
                    type='button'
                    onClick={() => openModal(project)}
                    className='flex h-full w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-4 pr-12 text-left focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-4 sm:px-4 sm:pr-12'
                  >
                    <span
                      aria-hidden='true'
                      className='grid h-11 w-16 shrink-0 place-items-center overflow-hidden rounded-md border border-current/10 p-1.5 sm:w-20'
                    >
                      {project.logo ? (
                        <span className={`grid size-full place-items-center rounded-sm px-0.5 ${project.logo.darkBackground ? 'bg-zinc-900' : 'bg-white'}`}>
                          <img
                            src={project.logo.src}
                            alt=''
                            loading='lazy'
                            className='max-h-7 w-full object-contain'
                          />
                        </span>
                      ) : (
                        <span className='text-xs font-semibold tracking-wide'>
                          {project.title.split(' ').slice(0, 3).map((word) => word[0]).join('').toUpperCase()}
                        </span>
                      )}
                    </span>
                    <span className='min-w-0'>
                      <span className='block text-base leading-snug font-semibold sm:text-lg'>{project.title}</span>
                      <span className='mt-1.5 line-clamp-3 text-sm leading-relaxed text-[var(--site-muted)] sm:text-[15px]'>
                        {typeof project.description === 'string' ? project.description : project.description[0]}
                      </span>
                      <span className='mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-normal text-[var(--site-muted)] sm:text-[13px]'>
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </span>
                    </span>
                  </button>
                  <a
                    href={project.liveLink}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`Open ${project.title.trim()} live site in a new tab`}
                    className='absolute top-3 right-2 rounded-md p-2 text-[var(--site-muted)] transition-colors hover:bg-current/10 hover:text-[var(--site-text)] focus-visible:outline-2 focus-visible:outline-offset-2'
                  >
                    <ArrowUpRight size={17} aria-hidden='true' />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

    </main>

      {/* Modal */}
      {selectedProject && (
        <div 
          className='fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4 animate-fade-in'
          onClick={closeModal}
          role='dialog'
          aria-modal='true'
          aria-labelledby='modal-title'
        >
          <div 
            className='bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl animate-slide-up'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={closeModal}
              className='absolute cursor-pointer top-4 right-4 text-gray-400 hover:text-white text-4xl font-bold z-10 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-800 transition-colors'
              aria-label='Close modal'
            >
              ×
            </button>

            {/* Project Image */}
            <div className='relative h-[300px] md:h-[400px] overflow-hidden rounded-t-2xl'>
              <img 
                src={selectedProject.img} 
                alt={selectedProject.title} 
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 from-gray-900 to-transparent' />
            </div>

            {/* Project Details */}
            <div className='p-5 sm:p-8'>
              <h2 id='modal-title' className='mb-5 text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl'>
                {selectedProject.title}
              </h2>
             <div className="flex gap-4 overflow-x-auto w-full mb-8">
              {selectedProject.images?.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${selectedProject.title} screenshot ${index + 1}`}
                  className="h-64 w-auto object-cover rounded-lg"
                />
              ))}
            </div>
              <div className='mb-8'>
                {renderDescription(selectedProject.description)}
              </div>

              {/* Technologies */}
              <div className='mb-8'>
                <h3 className='mb-3 flex items-center text-lg font-semibold text-white'>
                  <span className='w-1 h-6 bg-blue-500 mr-3 rounded-full'></span>
                  Technologies Used
                </h3>
                <div className='flex flex-wrap gap-2'>
                  {selectedProject.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className='bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-700 transition-colors'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className='flex flex-col gap-3 text-sm sm:flex-row sm:text-base'>
                <a 
                  href={selectedProject.liveLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-all duration-300 flex-1 text-center font-semibold hover:shadow-lg hover:shadow-blue-500/50 transform hover:scale-105'
                >
                  View Live Site →
                </a>
                {selectedProject.githubLink && (
                  <a 
                    href={selectedProject.githubLink}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg transition-all duration-300 flex-1 text-center font-semibold'
                  >
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .projects-enter {
            animation: slide-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          .animate-fade-in {
            animation: fade-in 0.2s ease-out;
          }
          .animate-slide-up {
            animation: slide-up 0.3s ease-out;
          }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}

export default Projects
