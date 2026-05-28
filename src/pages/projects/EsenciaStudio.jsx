import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './ProjectPage.module.css'

export default function EsenciaStudio() {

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
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
      })
    }, { threshold: 0.07 })
    els.forEach(el => obs.observe(el))
    setTimeout(() => document.querySelectorAll(`.${styles.hero} .rv`).forEach(el => el.classList.add('in')), 80)
    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf); obs.disconnect() }
  }, [])

  const stack = ['WordPress', 'Elementor Pro', 'WooCommerce', 'Figma', 'SEO técnico', 'Rank Math', 'JSON-LD', 'Core Web Vitals', 'GEO', 'Google Business', 'Search Console', 'Chatbot IA', 'n8n', 'Hosting', 'Cloudflare', '2025–2026']

  const services = [
    { icon: 'ti-layout', name: 'Diseño & Desarrollo Web', desc: 'Webs con WordPress y Elementor, optimizadas para convertir y posicionar desde el primer día.' },
    { icon: 'ti-search', name: 'Posicionamiento SEO', desc: 'SEO local y nacional para aparecer en Google antes que la competencia. Resultados medibles.' },
    { icon: 'ti-robot', name: 'Automatización con IA', desc: 'Chatbots, flujos automáticos con n8n y Make. Menos tareas repetitivas, más resultados.' },
    { icon: 'ti-shopping-cart', name: 'Ecommerce', desc: 'Tiendas WooCommerce optimizadas para la conversión con SEO en cada ficha de producto.' },
    { icon: 'ti-brand-instagram', name: 'Redes Sociales', desc: 'Estrategia, diseño y gestión de Instagram, TikTok y Facebook para convertir seguidores en clientes.' },
    { icon: 'ti-speakerphone', name: 'Landing Pages', desc: 'Páginas de alta conversión para campañas, lanzamientos y captación de leads.' },
    { icon: 'ti-palette', name: 'Branding', desc: 'Logotipo, paleta, tipografía y guía de estilo. Una identidad visual que se recuerda.' },
    { icon: 'ti-shield-check', name: 'Mantenimiento', desc: 'Actualizaciones, backups diarios, seguridad activa y soporte técnico mensual.' },
  ]

  const results = [
    { num: '+187%', label: 'Tráfico orgánico', desc: 'Aumento medio de visitas desde Google en los primeros 6 meses con SEO activo.' },
    { num: '×2.4', label: 'Tasa de conversión', desc: 'Contactos y ventas multiplicados respecto a la web anterior del cliente.' },
    { num: '<2s', label: 'Velocidad de carga', desc: 'Todas las webs cargan en menos de 2 segundos. Google premia la velocidad.' },
    { num: '100%', label: 'Clientes satisfechos', desc: 'Ningún proyecto terminado sin la aprobación total del cliente.' },
  ]

  return (
    <>
      <div id="c-dot" />
      <div id="c-ring" />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGhost} aria-hidden="true">E</div>
        <div className={styles.heroBreadcrumb}>
          <Link to="/">Inicio</Link>
          <i className="ti ti-chevron-right" />
          <Link to="/#proyectos">Proyectos</Link>
          <i className="ti ti-chevron-right" />
          <span>Esencia Studio</span>
        </div>
        <span className={`${styles.heroBadge} rv`}>Proyecto propio · WordPress · Diseño web & Marketing digital</span>
        <h1 className={`${styles.heroTitle} rv d1`}>Esencia Studio</h1>
        <p className={`${styles.heroSub} rv d2`}>
          Estudio digital propio de diseño web y marketing digital en Huelva.<br />
          Construido de cero: web, SEO, chatbot con IA, Google Business y clientes reales.
        </p>
        <div className={`${styles.heroBtns} rv d3`}>
          <a href="https://esenciastudio.es" target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.btnFilled}`}>
            <i className="ti ti-external-link" /> Ver la web en vivo
          </a>
        </div>
        <div className={`${styles.heroStats} rv d4`}>
          <div className={styles.hStat}><span className={styles.hStatNum}>8</span><span className={styles.hStatLabel}>Servicios</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>IA</span><span className={styles.hStatLabel}>Chatbot propio</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>SEO</span><span className={styles.hStatLabel}>Local + técnico</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>100%</span><span className={styles.hStatLabel}>Proyectos personalizados</span></div>
        </div>
      </section>

      {/* ── IFRAME ── */}
      <section className={styles.iframeSection}>
        <div className={`${styles.iframeWrap} rv`}>
          <div className={styles.iframeBrowser}>
            <div className={styles.browserBar}>
              <div className={styles.browserDots}><span /><span /><span /></div>
              <div className={styles.browserUrl}>
                <i className="ti ti-lock" /> esenciastudio.es
              </div>
              <a href="https://esenciastudio.es" target="_blank" rel="noreferrer" className={styles.browserOpen}>
                <i className="ti ti-external-link" />
              </a>
            </div>
            <iframe src="https://esenciastudio.es" title="Esencia Studio" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ── EL PROYECTO ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>01 · El proyecto</p>
          <h2 className={`${styles.sTitle} rv d1`}>No un ejercicio.<br /><em>Un negocio real.</em></h2>
          <div className={`${styles.twoCol} rv d2`}>
            <p>Esencia Studio nació como espacio para aplicar todo lo aprendido de forma autónoma — y acabó siendo un estudio digital real con clientes, servicios, precios y entregables concretos. Diseño web, SEO, automatización con IA y marketing digital bajo una sola marca.</p>
            <p>La web no es solo un portfolio. Es un funnel completo: tiene página de servicios, página de precios, proceso de trabajo, resultados con métricas reales, blog, FAQ y un chatbot propio impulsado con IA que responde dudas de clientes en tiempo real.</p>
          </div>
          <blockquote className={`${styles.quote} rv d3`}>
            "Diseño web, SEO y marketing digital para negocios que quieren crecer de verdad."
          </blockquote>
        </div>
      </section>

      {/* ── SERVICIOS ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>02 · Servicios</p>
          <h2 className={`${styles.sTitle} rv d1`}>Todo lo que un negocio<br /><em>necesita online.</em></h2>
          <div className={`${styles.featureList} rv d2`}>
            {services.map(s => (
              <div key={s.name} className={styles.featureItem}>
                <i className={`ti ${s.icon}`} />
                <div>
                  <strong>{s.name}</strong>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHATBOT IA ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>03 · Chatbot con IA</p>
          <h2 className={`${styles.sTitle} rv d1`}>Un asistente que<br /><em>trabaja sin parar.</em></h2>
          <div className={`${styles.veraGrid} rv d2`}>
            <div>
              <p className={styles.bodyText}>La web tiene integrado un chatbot propio impulsado por IA que responde preguntas frecuentes de clientes potenciales en tiempo real — precios, servicios, proceso de trabajo, tiempos de entrega. Sin que nadie tenga que estar al otro lado.</p>
              <div className={styles.veraSpecs}>
                <div className={styles.veraSpec}>
                  <i className="ti ti-message-chatbot" />
                  <div><strong>Respuestas en tiempo real</strong><span>Resuelve dudas sobre precios, servicios y proceso sin intervención humana.</span></div>
                </div>
                <div className={styles.veraSpec}>
                  <i className="ti ti-brain" />
                  <div><strong>Impulsado por IA</strong><span>Integración con modelo de lenguaje para respuestas naturales y contextuales.</span></div>
                </div>
                <div className={styles.veraSpec}>
                  <i className="ti ti-clock-24" />
                  <div><strong>Disponible 24/7</strong><span>Capta leads y responde consultas incluso fuera del horario laboral.</span></div>
                </div>
                <div className={styles.veraSpec}>
                  <i className="ti ti-settings-automation" />
                  <div><strong>Personalizado para la marca</strong><span>Tono, nombre y conocimiento de la empresa configurados desde cero.</span></div>
                </div>
              </div>
            </div>
            <div className={styles.veraChat}>
              <div className={styles.veraChatHeader}>
                <div className={styles.veraAvatar}>E</div>
                <div>
                  <strong>Esencia</strong>
                  <span>Asistente de Esencia Studio · IA</span>
                </div>
              </div>
              <div className={styles.veraChatBody}>
                <div className={styles.chatBubbleVera}>¡Hola! Soy el asistente de Esencia Studio. ¿En qué puedo ayudarte hoy?</div>
                <div className={styles.chatBubbleUser}>¿Cuánto cuesta una web?</div>
                <div className={styles.chatBubbleVera}>Depende del proyecto, pero una landing page parte desde 350€ y una web completa desde 650€. ¿Me cuentas qué tipo de negocio tienes? Así te doy un presupuesto más ajustado.</div>
                <div className={styles.chatBubbleUser}>¿Cuánto tiempo tardáis?</div>
                <div className={styles.chatBubbleVera}>Una landing en 5-7 días. Una web completa en 2-3 semanas. Siempre con plazo concreto antes de empezar.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESO ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>04 · Proceso de trabajo</p>
          <h2 className={`${styles.sTitle} rv d1`}>Claro, transparente<br /><em>y sin sorpresas.</em></h2>
          <div className={`${styles.processGrid} rv d2`}>
            {[
              { step: '01', when: 'Día 1 · Gratis', name: 'Descubrimiento', desc: 'Reunión para entender el negocio, objetivos y audiencia. Propuesta personalizada sin compromiso.' },
              { step: '02', when: 'Semana 1', name: 'Estrategia & Diseño', desc: 'Mockup completo en Figma antes de escribir código. El cliente aprueba cada detalle con 2 rondas de revisión.' },
              { step: '03', when: 'Semana 2–3', name: 'Desarrollo', desc: 'Construcción con SEO técnico integrado, Core Web Vitals y tests en todos los dispositivos.' },
              { step: '04', when: 'Entrega final', name: 'Entrega & Soporte', desc: 'Publicación, formación para gestionar la web y soporte técnico post-lanzamiento con informes mensuales.' },
            ].map(p => (
              <div key={p.step} className={styles.processCard}>
                <div className={styles.processStep}>{p.step}</div>
                <div className={styles.processWhen}>{p.when}</div>
                <div className={styles.processName}>{p.name}</div>
                <p className={styles.processDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTADOS ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>05 · Resultados</p>
          <h2 className={`${styles.sTitle} rv d1`}>Métricas reales,<br /><em>no promesas.</em></h2>
          <div className={`${styles.resultsGrid} rv d2`}>
            {results.map(r => (
              <div key={r.num} className={styles.resultCard}>
                <span className={styles.resultNum}>{r.num}</span>
                <strong>{r.label}</strong>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LO QUE DEMUESTRA ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>06 · Lo que demuestra</p>
          <h2 className={`${styles.sTitle} rv d1`}>Autonomía real<br /><em>de principio a fin.</em></h2>
          <div className={`${styles.proofGrid} rv d2`}>
            <div className={styles.proofCard}>
              <i className="ti ti-world" />
              <strong>Desarrollo web completo</strong>
              <p>WordPress, Elementor, WooCommerce, hosting, dominio, Cloudflare y SSL. Toda la infraestructura gestionada de forma autónoma.</p>
            </div>
            <div className={styles.proofCard}>
              <i className="ti ti-search" />
              <strong>SEO local desde cero</strong>
              <p>Google Business Profile, Search Console, Rank Math, JSON-LD y estrategia de keywords para Huelva. Sin agencia externa.</p>
            </div>
            <div className={styles.proofCard}>
              <i className="ti ti-robot" />
              <strong>IA integrada en producción</strong>
              <p>Chatbot propio funcionando en la web real, captando leads y respondiendo consultas de clientes de forma autónoma.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STACK ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>07 · Tecnologías</p>
          <h2 className={`${styles.sTitle} rv d1`}>Stack completo,<br /><em>todo gestionado en solitario.</em></h2>
          <div className={`${styles.stackWrap} rv d2`}>
            {stack.map(s => <span key={s} className={styles.stackChip}>{s}</span>)}
          </div>
        </div>
      </section>

      {/* ── NAV ── */}
      <section className={styles.projNav}>
        <Link to="/proyectos/dehesa-real" className={styles.projNavBack}>
          <i className="ti ti-arrow-left" /> Anterior: Dehesa Real
        </Link>
        <Link to="/#proyectos" className={styles.projNavNext}>
          Ver todos los proyectos <i className="ti ti-arrow-right" />
        </Link>
      </section>
    </>
  )
}