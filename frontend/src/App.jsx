import React from 'react'
import { Button } from '@/components/ui/button'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import PortfolioLayout from './layout/PortfolioLayout'
import About from './components/home/About'
import Projects from './pages/Projects'
import Experience from './components/home/Experience'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import Skills from './pages/Skills'

const App = () => {
  return (
    <div>
      <Routes>

        <Route element={<PortfolioLayout />}>
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" >
            <Route index element={<Projects />} />  
            <Route path=":projectId" element={<ProjectDetail />} />
          </Route>

          <Route path="skills" element={<Skills />} />
          <Route path="experience" element={<Experience />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
