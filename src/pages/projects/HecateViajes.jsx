import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './ProjectPage.module.css'

export default function HecateViajes() {

  useEffect(() => {
    const dot = document.getElementById('c-dot')
    const ring = document.getElementById('c-ring')
    if (!dot || !ring) return
    let mx = 0, my = 0, rx = 0, ry = 0
    const move = e => {
      mx = e.clientX; my = e.clientY
      dot.style.left = (mx - 3) + 'px'
      dot.style.top  = (my - 3) + 'px'
    }
    document.addEventListener('mousemove', move)
    let raf
    const loop = () => {
      rx += (mx - rx - 14) * 0.13
      ry += (my - ry - 14) * 0.13
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      raf = requestAnimationFrame(loop)
    }
    loop()
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.07 })
    els.forEach(el => obs.observe(el))
    setTimeout(() => document.querySelectorAll(`.${styles.hero} .rv`).forEach(el => el.classList.add('in')), 80)
    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf); obs.disconnect() }
  }, [])

  const stack = ['WordPress', 'Elementor Pro', 'HTML5', 'CSS3', 'SEO técnico', 'Rank Math', 'JSON-LD', 'Core Web Vitals', 'GEO', 'Responsive', 'IP10', '2026']

  return (
    <>
      <div id="c-dot" />
      <div id="c-ring" />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGhost} aria-hidden="true">H</div>
        <div className={styles.heroBreadcrumb}>
          <Link to="/">Inicio</Link>
          <i className="ti ti-chevron-right" />
          <Link to="/#proyectos">Proyectos</Link>
          <i className="ti ti-chevron-right" />
          <span>Hécate Viajes</span>
        </div>
        <span className={`${styles.heroBadge} rv`}>Proyecto real · Prácticas IP10 · WordPress</span>
        <h1 className={`${styles.heroTitle} rv d1`}>Hécate Viajes</h1>
        <p className={`${styles.heroSub} rv d2`}>
          Web completa para agencia de viajes de autor con filosofía anti-turismo de masas.<br />
          Desarrollada en prácticas con cliente final real, desde wireframe hasta producción.
        </p>
        <div className={`${styles.heroBtns} rv d3`}>
          <a href="https://hecateviajes.es" target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.btnFilled}`}>
            <i className="ti ti-external-link" /> Ver web en vivo
          </a>
          <a href="https://esenciastudio.es/portfolio/hecate-viajes/" target="_blank" rel="noreferrer" className={styles.btn}>
            <i className="ti ti-eye" /> Ver case study
          </a>
        </div>
        <div className={`${styles.heroStats} rv d4`}>
          <div className={styles.hStat}><span className={styles.hStatNum}>7+</span><span className={styles.hStatLabel}>Secciones diseñadas</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>100%</span><span className={styles.hStatLabel}>Responsive</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>Real</span><span className={styles.hStatLabel}>En producción</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>IP10</span><span className={styles.hStatLabel}>Agencia Digital</span></div>
        </div>
      </section>

      {/* ── IFRAME ── */}
      <section className={styles.iframeSection}>
        <div className={`${styles.iframeWrap} rv`}>
          <div className={styles.iframeBrowser}>
            <div className={styles.browserBar}>
              <div className={styles.browserDots}>
                <span /><span /><span />
              </div>
              <div className={styles.browserUrl}>
                <i className="ti ti-lock" /> hecateviajes.es
              </div>
              <a href="https://hecateviajes.es" target="_blank" rel="noreferrer" className={styles.browserOpen}>
                <i className="ti ti-external-link" />
              </a>
            </div>
            <iframe
              src="https://hecateviajes.es"
              title="Hécate Viajes"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── EL PROYECTO ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>01 · El proyecto</p>
          <h2 className={`${styles.sTitle} rv d1`}>No un catálogo.<br /><em>Una agencia con alma.</em></h2>
          <div className={`${styles.twoCol} rv d2`}>
            <p>Hécate Viajes no quería una web de viajes más. Tenía una filosofía muy clara — contra el turismo de masas, a favor del destino real. Grupos de máximo 8 personas, guías locales de confianza, restauración del lugar. Y eso tenía que notarse desde el primer pixel.</p>
            <p>El reto era construir una presencia digital que hablara con la misma voz que la marca: cercana, honesta, sin lenguaje de folleto. Con cliente final real dentro de IP10, desde el primer wireframe hasta el deploy en producción.</p>
          </div>
          <blockquote className={`${styles.quote} rv d3`}>
            "No queremos que seas alguien que invade un lugar. Queremos que lo enriquezcas."
          </blockquote>
        </div>
      </section>

      {/* ── LO QUE SE DESARROLLÓ ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>02 · Lo que se desarrolló</p>
          <h2 className={`${styles.sTitle} rv d1`}>7 secciones.<br /><em>Un funnel completo.</em></h2>
          <div className={`${styles.featureList} rv d2`}>
            <div className={styles.featureItem}>
              <i className="ti ti-movie" />
              <div>
                <strong>Hero cinematográfico</strong>
                <p>Fondo oscuro noche, filosofía de marca y llamada a la acción directa. Sin stock photos genéricas.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-map-2" />
              <div>
                <strong>Tours y escapadas</strong>
                <p>Filtros por zona y categoría. Grupos máx. 8, precio visible, tono sin resorts ni palabras vacías.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-adjustments" />
              <div>
                <strong>Viajes a medida</strong>
                <p>Formulario que pregunta por experiencias deseadas, no solo destino y fecha.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-book" />
              <div>
                <strong>Guías editoriales</strong>
                <p>Escritas desde experiencia real. Sin afiliados, sin patrocinios, sin trampa.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-pencil" />
              <div>
                <strong>Blog con voz propia</strong>
                <p>Diario de viajes que no parece un blog corporativo. Tono humano y específico.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-message-circle" />
              <div>
                <strong>Contacto multicanal</strong>
                <p>WhatsApp, email, teléfono. Tono informal y humano, como hablar con alguien que conoces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STACK ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>03 · Stack técnico</p>
          <h2 className={`${styles.sTitle} rv d1`}>WordPress con<br /><em>criterio profesional.</em></h2>
          <div className={`${styles.stackDetailGrid} rv d2`}>
            {[
              { icon: 'ti-brand-wordpress', name: 'WordPress', desc: 'CMS principal. El cliente puede gestionarlo sin ayuda técnica tras la entrega.' },
              { icon: 'ti-layout', name: 'Elementor Pro', desc: 'Maquetación visual completa con CSS aislado sin romper el tema base.' },
              { icon: 'ti-search', name: 'SEO técnico', desc: 'Rank Math, JSON-LD, meta tags y arquitectura de información orientada a conversión desde el día 1.' },
              { icon: 'ti-code', name: 'HTML5 + CSS3', desc: 'Código personalizado con CSS aislado compatible con WordPress.' },
              { icon: 'ti-gauge', name: 'Core Web Vitals', desc: 'Auditoría de rendimiento, imágenes en WebP y optimización de tiempos de carga.' },
              { icon: 'ti-robot', name: 'GEO', desc: 'Visibilidad en respuestas de ChatGPT, Gemini y Perplexity para aparecer donde buscan los viajeros.' },
            ].map(item => (
              <div key={item.name} className={styles.stackDetailCard}>
                <i className={`ti ${item.icon}`} />
                <strong>{item.name}</strong>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IDENTIDAD ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>04 · Diseño e identidad</p>
          <h2 className={`${styles.sTitle} rv d1`}>Noche, azul y verde.<br /><em>Sin lenguaje de folleto.</em></h2>
          <div className={`${styles.twoCol} rv d2`}>
            <p>La guía de marca de Hécate es muy clara — nada de "experiencias inolvidables" ni "paraísos accesibles". El lenguaje debe ser específico y honesto. Eso se traduce en una paleta con carácter propio y un tono que se siente diferente al primer vistazo.</p>
            <p>Heroes con fondo oscuro noche, azul Hécate como color de acción, tipografía serif para impacto y sans-serif para legibilidad. Navbar que cambia al hacer scroll, filtros de tours con precio desglosado al detalle.</p>
          </div>
          <div className={`${styles.paletteRow} rv d3`}>
            <div className={styles.paletteChip} style={{ background: '#0D1B2A' }}>
              <span style={{ color: '#fff' }}>Noche</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>#0D1B2A</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#3AABDB' }}>
              <span style={{ color: '#fff' }}>Hécate</span>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>#3AABDB</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#4A9E6B' }}>
              <span style={{ color: '#fff' }}>Selva</span>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>#4A9E6B</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#1A3F2D' }}>
              <span style={{ color: '#fff' }}>Tierra</span>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>#1A3F2D</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#F5F7F5', border: '1px solid #ddd' }}>
              <span style={{ color: '#0D1B2A' }}>Musgo</span>
              <span style={{ color: '#888' }}>#F5F7F5</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── LO QUE DEMUESTRA ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>05 · Lo que demuestra</p>
          <h2 className={`${styles.sTitle} rv d1`}>Experiencia real.<br /><em>Cliente real.</em></h2>
          <div className={`${styles.proofGrid} rv d2`}>
            <div className={styles.proofCard}>
              <i className="ti ti-building" />
              <strong>Trabajo en agencia real</strong>
              <p>Proyecto con cliente final dentro de IP10. Comunicación profesional, gestión de cambios, plazos reales y entrega en producción.</p>
            </div>
            <div className={styles.proofCard}>
              <i className="ti ti-search" />
              <strong>SEO desde el día 1</strong>
              <p>No solo diseño. SEO técnico, JSON-LD, Core Web Vitals y GEO implementados desde la arquitectura, no como añadido final.</p>
            </div>
            <div className={styles.proofCard}>
              <i className="ti ti-palette" />
              <strong>Identidad trasladada</strong>
              <p>La guía de marca de Hécate es específica y exigente. Trasladarla a código sin perder ni un matiz es el trabajo real de diseño.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STACK CHIPS ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>06 · Tecnologías</p>
          <div className={`${styles.stackWrap} rv d1`}>
            {stack.map(s => <span key={s} className={styles.stackChip}>{s}</span>)}
          </div>
        </div>
      </section>

      {/* ── NAV ── */}
      <section className={styles.projNav}>
        <Link to="/proyectos/velaris" className={styles.projNavBack}>
          <i className="ti ti-arrow-left" /> Anterior: Velaris
        </Link>
        <Link to="/proyectos/dehesa-real" className={styles.projNavNext}>
          Siguiente: Dehesa Real <i className="ti ti-arrow-right" />
        </Link>
      </section>
    </>
  )
}