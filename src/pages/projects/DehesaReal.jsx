import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './ProjectPage.module.css'

export default function DehesaReal() {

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

  const stack = ['React 18', 'Vite', 'CSS custom properties', 'Context API', 'localStorage', 'Vercel', 'SEO técnico', 'Schema.org', 'Open Graph', 'useSEO hook', 'Mobile-first', 'Hash routing', '2026']

  const schemas = [
    { type: 'Product', desc: 'Precio, stock y valoraciones en cada ficha. Google puede mostrar rich snippets en los resultados.', badge: 'Rich snippets en Google' },
    { type: 'FAQPage', desc: 'Preguntas y respuestas indexables. Google las muestra desplegables ocupando más espacio.', badge: 'Resultados expandibles' },
    { type: 'WebSite + SearchAction', desc: 'Permite que Google muestre un buscador directo en el resultado de la página de inicio.', badge: 'Sitelinks search box' },
    { type: 'Article', desc: 'Fecha, autor y publisher en cada artículo del blog para que Google entienda el contenido editorial.', badge: 'Contenido editorial' },
    { type: 'FoodEstablishment', desc: 'Empresa con coordenadas GPS, horarios y contacto para aparecer en Google Maps y Knowledge Panel.', badge: 'Google Maps · Knowledge Panel' },
    { type: 'CollectionPage · AboutPage · Blog', desc: 'Catálogo, sobre nosotros y blog tipados correctamente para que Google entienda la estructura del sitio.', badge: 'Estructura semántica' },
  ]

  return (
    <>
      <div id="c-dot" />
      <div id="c-ring" />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGhost} aria-hidden="true">D</div>
        <div className={styles.heroBreadcrumb}>
          <Link to="/">Inicio</Link>
          <i className="ti ti-chevron-right" />
          <Link to="/#proyectos">Proyectos</Link>
          <i className="ti ti-chevron-right" />
          <span>Dehesa Real</span>
        </div>
        <span className={`${styles.heroBadge} rv`}>Proyecto de portfolio · React + Vite</span>
        <h1 className={`${styles.heroTitle} rv d1`}>Dehesa Real</h1>
        <p className={`${styles.heroSub} rv d2`}>
          Ecommerce premium de productos ibéricos artesanales de la Sierra de Huelva.<br />
          16 páginas funcionales, design system propio en CSS puro — sin librerías de UI.
        </p>
        <div className={`${styles.heroBtns} rv d3`}>
          <a href="https://dehesa-real.vercel.app" target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.btnFilled}`}>
            <i className="ti ti-external-link" /> Ver proyecto en vivo
          </a>
          <a href="https://github.com/rociiomoraa" target="_blank" rel="noreferrer" className={styles.btn}>
            <i className="ti ti-brand-github" /> Ver en GitHub
          </a>
        </div>
        <div className={`${styles.heroStats} rv d4`}>
          <div className={styles.hStat}><span className={styles.hStatNum}>16</span><span className={styles.hStatLabel}>Páginas funcionales</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>0</span><span className={styles.hStatLabel}>Librerías de UI</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>React</span><span className={styles.hStatLabel}>+ Vite + CSS puro</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>SEO</span><span className={styles.hStatLabel}>hook propio</span></div>
        </div>
      </section>

      {/* ── IFRAME / sin URL pública real, preview estático ── */}
      <section className={`${styles.sec} ${styles.secAlt}`} style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div style={{ padding: '48px 56px' }}>
          <div className={`${styles.iframeBrowser} rv`}>
            <div className={styles.browserBar}>
              <div className={styles.browserDots}><span /><span /><span /></div>
              <div className={styles.browserUrl}>
                <i className="ti ti-lock" /> dehesa-real.vercel.app
              </div>
              <a href="https://dehesa-real.vercel.app" target="_blank" rel="noreferrer" className={styles.browserOpen}>
                <i className="ti ti-external-link" />
              </a>
            </div>
            <iframe src="https://dehesa-real.vercel.app" title="Dehesa Real" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ── EL RETO ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>01 · El reto</p>
          <h2 className={`${styles.sTitle} rv d1`}>Una marca que<br /><em>pareciera real.</em></h2>
          <div className={`${styles.twoCol} rv d2`}>
            <p>El objetivo no era construir un ejercicio técnico. Era construir algo que pudiera confundirse con una marca en producción — con identidad propia, territorio concreto y una historia que el usuario creyera.</p>
            <p>Dehesa Real necesitaba transmitir la autenticidad de los productos ibéricos de la Sierra de Huelva, con un tono rústico-premium inspirado en referencias como Cinco Jotas, pero construido desde cero y sin depender de ninguna plantilla.</p>
          </div>
          <blockquote className={`${styles.quote} rv d3`}>
            "No un ejercicio técnico. Una web que podría estar en producción mañana."
          </blockquote>
        </div>
      </section>

      {/* ── LA SOLUCIÓN ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>02 · La solución</p>
          <h2 className={`${styles.sTitle} rv d1`}>16 páginas.<br /><em>Cero librerías de UI.</em></h2>
          <div className={`${styles.featureList} rv d2`}>
            <div className={styles.featureItem}>
              <i className="ti ti-layout-grid" />
              <div>
                <strong>Catálogo completo</strong>
                <p>21 productos con filtros avanzados, ordenación y sidebar sticky por categoría.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-shopping-cart" />
              <div>
                <strong>Carrito persistente</strong>
                <p>localStorage, barra de envío gratis progresiva y cupón de descuento funcional.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-credit-card" />
              <div>
                <strong>Checkout en 3 pasos</strong>
                <p>Validación, múltiples métodos de pago y confirmación con timeline animado.</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <i className="ti ti-user-circle" />
              <div>
                <strong>Autenticación completa</strong>
                <p>Registro, login, perfil editable, historial de pedidos y lista de deseos.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEO ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>03 · SEO técnico</p>
          <h2 className={`${styles.sTitle} rv d1`}>Sin librerías.<br /><em>SEO propio desde cero.</em></h2>
          <div className={`${styles.twoCol} rv d2`} style={{ marginBottom: '48px' }}>
            <p style={{ color: 'rgba(253,246,248,0.55)' }}>La mayoría de proyectos React ignoran el SEO o delegan en librerías externas. En Dehesa Real se construyó un hook propio — <code style={{ fontFamily: 'monospace', color: 'var(--rose-lt)', fontSize: '14px' }}>useSEO</code> — que actualiza dinámicamente cada meta tag, Open Graph, Twitter Card y Schema.org en cada cambio de ruta. Puro DOM, cero dependencias.</p>
            <p style={{ color: 'rgba(253,246,248,0.55)' }}>Cada página tiene su propio título, descripción, canonical y Schema.org. Google lo ve todo.</p>
          </div>
          <div className={`${styles.schemaGrid} rv d3`}>
            {schemas.map(s => (
              <div key={s.type} className={styles.schemaCard}>
                <span className={styles.schemaBadge}>{s.badge}</span>
                <strong>{s.type}</strong>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STACK ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>04 · Stack técnico</p>
          <h2 className={`${styles.sTitle} rv d1`}>Decisiones<br /><em>con criterio.</em></h2>
          <div className={`${styles.stackDetailGrid} rv d2`}>
            {[
              { icon: 'ti-brand-react',   name: 'React 18',     desc: 'Componentes funcionales y hooks. Sin clases, sin código legacy.' },
              { icon: 'ti-bolt',          name: 'Vite',         desc: 'Arranque en milisegundos. Build optimizado para producción.' },
              { icon: 'ti-brush',         name: 'CSS puro',     desc: 'Design system con custom properties. Sin Tailwind, sin Bootstrap.' },
              { icon: 'ti-circles',       name: 'Context API',  desc: 'Tres contextos globales: carrito, autenticación y lista de deseos.' },
              { icon: 'ti-brand-vercel',  name: 'Vercel',       desc: 'Deploy automático. Push a GitHub y en 60 segundos en producción.' },
              { icon: 'ti-search',        name: 'SEO técnico',  desc: 'Hook useSEO propio. Schema.org, Open Graph y canonical por ruta.' },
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
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>05 · Decisiones de diseño</p>
          <h2 className={`${styles.sTitle} rv d1`}>Paleta de tierra.<br /><em>Tipografía editorial.</em></h2>
          <div className={`${styles.twoCol} rv d2`}>
            <p>Cinco tokens cromáticos con identidad propia. La combinación tipográfica más usada en marcas premium de alimentación: Cormorant Garamond para display, Jost para UI.</p>
            <p>Navbar transparente que se vuelve sólido al hacer scroll, menú hamburguesa animado en móvil, filtros en drawer desde abajo. Cada detalle pensado para que el usuario se quede.</p>
          </div>
          <div className={`${styles.paletteRow} rv d3`}>
            <div className={styles.paletteChip} style={{ background: '#3D1F0D' }}>
              <span style={{ color: '#fff' }}>Roble</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>#3D1F0D</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#7B1D2A' }}>
              <span style={{ color: '#fff' }}>Burdeos</span>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>#7B1D2A</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#8C5E3A' }}>
              <span style={{ color: '#fff' }}>Corcho</span>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>#8C5E3A</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#C9956A' }}>
              <span style={{ color: '#fff' }}>Bellota</span>
              <span style={{ color: 'rgba(255,255,255,0.6)' }}>#C9956A</span>
            </div>
            <div className={styles.paletteChip} style={{ background: '#F5EFE4', border: '1px solid #ddd' }}>
              <span style={{ color: '#3D1F0D' }}>Lino</span>
              <span style={{ color: '#8C5E3A' }}>#F5EFE4</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── LO QUE DEMUESTRA ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>06 · Lo que demuestra</p>
          <h2 className={`${styles.sTitle} rv d1`}>Qué ve<br /><em>cada perfil.</em></h2>
          <div className={`${styles.proofGrid} rv d2`}>
            <div className={styles.proofCard}>
              <i className="ti ti-building-store" />
              <strong>Cliente no técnico</strong>
              <p>Una web bonita, cuidada y que transmite confianza para comprar. Parece real porque lo es.</p>
            </div>
            <div className={styles.proofCard}>
              <i className="ti ti-code" />
              <strong>Empresa tech</strong>
              <p>React con arquitectura limpia, Context API, código escalable y SEO propio. Listo para conectar a Supabase o cualquier API real.</p>
            </div>
            <div className={styles.proofCard}>
              <i className="ti ti-palette" />
              <strong>Director creativo</strong>
              <p>Criterio tipográfico, paleta con intención, espaciado editorial y jerarquía visual consistente en todas las páginas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STACK CHIPS ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>07 · Tecnologías</p>
          <div className={`${styles.stackWrap} rv d1`}>
            {stack.map(s => <span key={s} className={styles.stackChip}>{s}</span>)}
          </div>
        </div>
      </section>

      {/* ── NAV ── */}
      <section className={styles.projNav}>
        <Link to="/proyectos/hecate-viajes" className={styles.projNavBack}>
          <i className="ti ti-arrow-left" /> Anterior: Hécate Viajes
        </Link>
        <Link to="/proyectos/esencia-studio" className={styles.projNavNext}>
          Siguiente: Esencia Studio <i className="ti ti-arrow-right" />
        </Link>
      </section>
    </>
  )
}