import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Velaris from './pages/projects/Velaris'
import HecateViajes from './pages/projects/HecateViajes'
import DehesaReal from './pages/projects/DehesaReal'
import EsenciaStudio from './pages/projects/EsenciaStudio'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyectos/velaris" element={<Velaris />} />
        <Route path="/proyectos/hecate-viajes" element={<HecateViajes />} />
        <Route path="/proyectos/dehesa-real" element={<DehesaReal />} />
        <Route path="/proyectos/esencia-studio" element={<EsenciaStudio />} />
      </Routes>
      <Footer />
    </>
  )
}