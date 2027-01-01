import { Link } from 'react-router-dom'

const linkClass = 'underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4'

const Info = () => (
  <div className='mt-6 max-w-2xl space-y-5 text-base leading-relaxed sm:text-lg'>
    <p>
      Hi, I'm Gbolahan Coker, a full-stack software developer based in Lagos, Nigeria. I enjoy solving real-world
      problems and turning ideas into products people can actually use.
    </p>
    <p>
      At Shaaré, my work on the booking flow helped drive a <strong>25% increase in sales</strong> and{' '}
      <strong>30% growth in active users</strong>.
    </p>
    <p>
      Currently, I'm building Healthmate, a telemedicine platform that connects patients, doctors, and healthcare
      providers. I'm also exploring AI agents and intelligent automation.
    </p>
    <p className='text-base text-[var(--site-muted)]'>
      Read more <Link to='/about' className={linkClass}>about me</Link> or see my{' '}
      <Link to='/experience' className={linkClass}>experience</Link>.
    </p>
  </div>
)

export default Info
