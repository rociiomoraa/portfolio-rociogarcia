import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>Rocío García Mora</Link>
      <div className={styles.links}>
        {isHome ? (
          <>
            <a href="#sobre">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#stack">Stack</a>
            <a href="#experiencia">Experiencia</a>
          </>
        ) : (
          <Link to="/">← Volver</Link>
        )}
        <a href="#contacto" className={styles.cta}>Hablemos</a>
      </div>
    </nav>
  )
}