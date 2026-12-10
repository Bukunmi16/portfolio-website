import React from 'react'
import { Button } from '@/components/ui/button'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import PortfolioLayout from './layout/PortfolioLayout'
import About from './pages/About'
import Projects from './pages/Projects'
import Services from './pages/Services'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <div>
      <Routes>

        <Route element={<PortfolioLayout />}>
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="services" element={<Services />} />
          <Route path="experience" element={<Experience />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
