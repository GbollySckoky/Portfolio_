import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const publicationUrl = 'https://gbolahancoker.substack.com'
const featuredPost = {
  title: 'Why I Built Healthmate',
  url: `${publicationUrl}/p/why-i-built-healthmate`,
  date: '2026-10-22T14:56:55.000Z',
}

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })

const BlogPage = () => {
  const [posts, setPosts] = useState([featuredPost])

  useEffect(() => {
    const controller = new AbortController()

    const loadPosts = async () => {
      try {
        const response = await fetch('/.netlify/functions/substack', { signal: controller.signal })
        if (!response.ok) return

        const feed = new DOMParser().parseFromString(await response.text(), 'text/xml')
        const entries = Array.from(feed.querySelectorAll('rss > channel > item')).flatMap((item) => {
          const title = item.querySelector('title')?.textContent?.trim()
          const url = item.querySelector('link')?.textContent?.trim()
          const date = item.querySelector('pubDate')?.textContent?.trim()

          if (!title || !url?.startsWith(`${publicationUrl}/p/`) || !date) return []
          return [{ title, url, date }]
        })

        if (entries.length && !controller.signal.aborted) setPosts(entries)
      } catch {
        // Keep the featured article available when the feed cannot load.
      }
    }

    void loadPosts()
    return () => controller.abort()
  }, [])

  return (
    <main className='mx-auto w-full max-w-4xl px-5 pt-10 pb-24 sm:px-8 sm:pt-16'>
      <h1 className='text-3xl font-bold tracking-tight sm:text-4xl'>Blog</h1>
      <a
        href={`${publicationUrl}/subscribe`}
        target='_blank'
        rel='noopener noreferrer'
        className='mt-5 inline-flex items-center gap-2 rounded-lg border border-current/20 px-4 py-2 text-sm font-medium hover:bg-current/5 focus-visible:outline-2 focus-visible:outline-offset-4'
      >
        Subscribe on Substack
        <ArrowUpRight size={16} aria-hidden='true' />
        <span className='sr-only'> (opens in a new tab)</span>
      </a>

      <ul aria-label='Blog posts' className='mt-12 space-y-3'>
        {posts.map(({ title, url, date }) => (
          <li key={url}>
            <a
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center justify-between gap-4 rounded-xl border border-current/15 px-4 py-4 transition-colors hover:bg-current/5 focus-visible:outline-2 focus-visible:outline-offset-4'
            >
              <span>
                <span className='block font-medium'>{title}</span>
                {Number.isFinite(Date.parse(date)) && (
                  <time dateTime={new Date(date).toISOString()} className='mt-1 block text-sm text-[var(--site-muted)]'>
                    {dateFormatter.format(new Date(date))}
                  </time>
                )}
                <span className='sr-only'> (opens in a new tab)</span>
              </span>
              <ArrowUpRight size={18} className='shrink-0' aria-hidden='true' />
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default BlogPage
