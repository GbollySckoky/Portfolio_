import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteBackground from './components/SiteBackground'
import Header from './components/Header'
import PageMeta from './components/PageMeta'
import HomePage from './pages/homePage/HomePage'
import AboutPage from './pages/aboutPage/AboutPage'
import ExperiencePage from './pages/experiencePage/ExperiencePage'
import ProjectsPage from './pages/projectPage/ProjectsPage'
import BlogPage from './pages/blogPage/BlogPage'


const AppContent = () => {
  const [light, setLight] = useState(() => localStorage.getItem('portfolio-theme') === 'light')

  const toggleTheme = () => {
    localStorage.setItem('portfolio-theme', light ? 'dark' : 'light')
    setLight(!light)
  }

  return (
    <div className='site-shell relative isolate min-h-screen' data-theme={light ? 'light' : 'dark'}>
      <PageMeta />
      <SiteBackground />
      <div aria-hidden='true' className='site-texture pointer-events-none fixed inset-0 -z-10' />
      <Header light={light} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/projects' element={<ProjectsPage />} />
        <Route path='/experience' element={<ExperiencePage />} />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App