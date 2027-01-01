import { Link } from 'react-router-dom'
import FeaturedWork from './FeaturedWork'
import Findme from './Findme'
import Info from './Info'

const Home = () => {
  const email = 'gbolahandevmail@gmail.com'
  return (
    <main className='space-y-12 pt-12 pb-24 sm:space-y-14 sm:pt-20'>
    <section className='mx-auto w-full max-w-4xl px-5 sm:px-8'>
      <h1 className='text-3xl leading-tight font-bold sm:text-4xl'>COKER GBOLAHAN</h1>
      <Info />
      <div className='mt-8 flex flex-wrap gap-3 text-sm font-medium'>
        <Link
          to='/projects'
          className='rounded-lg bg-[var(--site-text)] px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4'
        >
          <span className='text-[var(--site-bg)]'>View projects</span>
        </Link>
        <a
          href='#contact'
          className='rounded-lg border border-current/25 px-5 py-2.5 hover:bg-current/5 focus-visible:outline-2 focus-visible:outline-offset-4'
        >
          Contact me
        </a>
      </div>
    </section>
    <FeaturedWork />
    <div id='contact' className='mx-auto mb-6 w-full max-w-4xl scroll-mt-8 px-5 sm:px-8'>
      <h2 id='contact-title' className='text-2xl font-semibold tracking-tight'>Get in touch</h2>
      <p className='mt-3 leading-relaxed text-[var(--site-muted)]'>
        Have a role or a project in mind? Send a message here or email{' '}
        <a href={`mailto:${email}`} className='break-words text-[var(--site-text)] underline underline-offset-4'>
          {email}
        </a>
        .
      </p>
    </div>
    <div className='mx-auto w-full max-w-4xl px-5 sm:px-8'>
      <Findme />
    </div>
  </main>
  )
}

export default Home
