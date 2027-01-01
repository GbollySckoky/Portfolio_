import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import healthmate from '../../assets/optimized/healthmate-patient.jpg'
import shaare from '../../assets/optimized/shaare-landing.jpg'
import mi86 from '../../assets/optimized/mi86.jpg'

const featured = [
  {
    title: 'Healthmate',
    summary: 'A telemedicine platform with separate interfaces for patients, doctors, and hospitals.',
    image: healthmate,
    url: 'https://www.healthmatepatient.com/',
  },
  {
    title: 'Shaaré',
    summary: 'Online booking and payment for home cleaning services.',
    image: shaare,
    url: 'https://www.getshaare.com/',
  },
  {
    title: 'MI86',
    summary: 'A consultancy website with a readiness assessment and an ROI calculator.',
    image: mi86,
    url: 'https://miscellaneous-mi86-website-hxtzgb-b90d36-178-104-15-202.sslip.io/',
  },
]

const FeaturedWork = () => (
  <section aria-labelledby='featured-title' className='mx-auto w-full max-w-4xl px-5 sm:px-8'>
    <div className='flex items-baseline justify-between gap-4'>
      <h2 id='featured-title' className='text-2xl font-semibold tracking-tight'>Featured work</h2>
      <Link to='/projects' className='text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4'>
        All projects
      </Link>
    </div>
    <ul className='mt-6 grid gap-8 sm:grid-cols-3 sm:gap-5'>
      {featured.map(({ title, summary, image, url }) => (
        <li key={title}>
          <a
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            className='group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4'
          >
            <img
              src={image}
              alt=''
              loading='lazy'
              className='aspect-[7/4] w-full rounded-lg border border-current/15 object-cover object-top'
            />
            <h3 className='mt-3 flex items-center gap-1 font-semibold group-hover:underline group-hover:underline-offset-4'>
              {title}
              <ArrowUpRight size={16} aria-hidden='true' />
              <span className='sr-only'> (opens in a new tab)</span>
            </h3>
            <p className='mt-1 text-sm leading-relaxed text-[var(--site-muted)]'>{summary}</p>
          </a>
        </li>
      ))}
    </ul>
  </section>
)

export default FeaturedWork
