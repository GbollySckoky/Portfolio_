import { Moon, Sun } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { socialProfiles } from './socialProfiles'

const pages = [
  { label: 'Blog', to: '/blog' },
  // { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  // { label: 'Experience', to: '/experience' },
]

interface HeaderProps {
  light: boolean
  onToggleTheme: () => void
}

const Header = ({ light, onToggleTheme }: HeaderProps) => (
  <header className='relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-4 sm:px-8'>
    <Link
      to='/'
      aria-label='Gbolahan Coker, home'
      className='header-mark inline-grid min-h-10 min-w-10 place-items-center rounded-lg border border-current/20 px-2 text-xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4'
    >
      <span aria-hidden='true' className='flex items-center'>
        <span>G</span>
        <span>C</span>
      </span>
    </Link>

    <nav aria-label='Primary navigation' className='order-last flex w-full flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:order-none sm:ml-auto sm:w-auto'>
      {pages.map(({ label, to }) => (
        <NavLink
          key={to}
          to={to}
          className='rounded-sm py-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:font-semibold aria-[current=page]:opacity-100'
        >
          {label}
        </NavLink>
      ))}
      <a
        href='https://docs.google.com/document/d/1PlOy-6PjIOZTrZEg9isLnd2soZDSZ9hUc7LJjrOTSIs/export?format=pdf'
        target='_blank'
        rel='noopener noreferrer'
        className='rounded-sm py-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4'
      >
        Résumé
      </a>
    </nav>

    <div className='flex items-center gap-1 sm:border-l sm:border-current/20 sm:pl-4'>
      {socialProfiles.map(({ title, url, iconPath }) => (
        <a
          key={title}
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={title}
          className='grid size-9 place-items-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2'
        >
          <svg viewBox='0 0 24 24' className='size-[17px]' fill='currentColor' aria-hidden='true'>
            <path d={iconPath} />
          </svg>
        </a>
      ))}
      <button
        type='button'
        onClick={onToggleTheme}
        aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
        className='grid size-9 cursor-pointer place-items-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2'
      >
        <Sun
          size={18}
          aria-hidden='true'
          className={`col-start-1 row-start-1 motion-safe:transition-opacity ${light ? 'opacity-100' : 'opacity-0'}`}
        />
        <Moon
          size={18}
          aria-hidden='true'
          className={`col-start-1 row-start-1 motion-safe:transition-opacity ${light ? 'opacity-0' : 'opacity-100'}`}
        />
      </button>
    </div>
  </header>
)

export default Header
