import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pages, pageTags } from '../seo'

const PageMeta = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const page = pages.find((entry) => entry.path === path)
    if (!page) return

    document.title = page.title
    for (const [selector, attribute, value] of pageTags(page)) {
      document.head.querySelector(selector)?.setAttribute(attribute, value)
    }
  }, [pathname])

  return null
}

export default PageMeta
