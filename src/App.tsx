import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/home/Home'
import About from './pages/about/About'
import Skills from './pages/skills/Skills'
import Projects from './pages/projects/Projects'

const App = () => {
  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto pt-20 min-h-screen select-none">
        <section className="min-h-120 h-full bg-dark p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10 rounded-md border border-dark-hover overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </section>
      </main>
    </>
  )
}

export default App
