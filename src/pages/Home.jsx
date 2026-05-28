import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { projects } from '../data/projects'
import styles from './Home.module.css'

export default function Home() {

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
    const hoverEls = document.querySelectorAll('a, button')
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hovering'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'))
    })
    let raf
    const loop = () => {
      rx += (mx - rx - 14) * 0.13
      ry += (my - ry - 14) * 0.13
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
      })
    }, { threshold: 0.07 })
    els.forEach(el => obs.observe(el))
    setTimeout(() => {
      document.querySelectorAll(`.${styles.hero} .rv`).forEach(el => el.classList.add('in'))
    }, 80)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <div id="c-dot" />
      <div id="c-ring" />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGhost} aria-hidden="true">RG</div>
        <p className={`${styles.heroBadge} rv`}>
          <i className="ti ti-map-pin" /> Huelva · Disponible en remoto
        </p>
        <h1 className={`${styles.heroTitle} rv d1`}>
          Desarrolladora<br />
          <em>frontend</em> &<br />
          SEO técnico.
        </h1>
        <div className={styles.heroFoot}>
          <p className={`${styles.heroDesc} rv d2`}>
            Construyo interfaces que <strong>funcionan, cargan rápido y posicionan</strong>.
            Titulada en DAM con experiencia real en producción.
          </p>
          <div className={`${styles.heroBtns} rv d3`}>
            <a href="#contacto" className={`${styles.btn} ${styles.btnFilled}`}>
              <i className="ti ti-mail" /> Contactar
            </a>
            <a href="#proyectos" className={styles.btn}>
              <i className="ti ti-layout-grid" /> Ver proyectos
            </a>
            <a href="https://github.com/rociiomoraa" target="_blank" rel="noreferrer" className={styles.btn}>
              <i className="ti ti-brand-github" /> GitHub
            </a>
            <a href="/cv-rocio-garcia.pdf" download="CV_Rocio_Garcia_Mora.pdf" className={styles.btn}>
              <i className="ti ti-download" /> Descargar CV
            </a>
          </div>
        </div>
      </section>

      {/* ── SOBRE MÍ ── */}
      <section className={styles.sec} id="sobre">
        <p className={`${styles.eyebrow} rv`}>01 · Sobre mí</p>
        <h2 className={`${styles.sTitle} rv d1`}>
          Código con criterio,<br /><em>no solo con sintaxis.</em>
        </h2>
        <div className={styles.aboutGrid}>
          <div className={`${styles.aboutText} rv d2`}>
            <p>Soy Rocío, titulada en <strong>Desarrollo de Aplicaciones Multiplataforma</strong>. Me especializo en el cruce entre frontend y SEO técnico porque entiendo que una web bien construida es, al mismo tiempo, rápida, accesible y visible.</p>
            <p>Con experiencia en agencia digital y proyectos propios reales, sé desenvolverme tanto en un equipo técnico como en comunicación directa con el cliente. Aprendo rápido, entrego a tiempo y cuido los detalles.</p>
            <p>Busco incorporarme a un equipo donde pueda aportar desde el primer día, en <strong>remoto o híbrido</strong>.</p>
            <ul className={styles.traitList}>
              <li><i className="ti ti-message-circle" />Comunicación directa con cliente final</li>
              <li><i className="ti ti-clock-hour-4" />Entrega en plazo, sin excusas</li>
              <li><i className="ti ti-puzzle" />Resolución de incidencias en producción</li>
              <li><i className="ti ti-trending-up" />Aprendizaje autónomo y continuo</li>
              <li><i className="ti ti-users" />Trabajo en equipo técnico remoto</li>
            </ul>
          </div>
          <div className={`${styles.asideCards} rv d3`}>
            <div className={styles.aCard}>
              <i className="ti ti-bolt" />
              <div className={styles.aCardTitle}>Frontend que ya viene optimizado</div>
              <p>Integro SEO técnico y rendimiento desde el primer componente: semántica, JSON-LD y Core Web Vitals van dentro del mismo flujo de desarrollo.</p>
            </div>
            <div className={styles.aCard}>
              <i className="ti ti-brain" />
              <div className={styles.aCardTitle}>Visible también en IA</div>
              <p>Trabajo con GEO para que los proyectos aparezcan en ChatGPT, Gemini y Perplexity. Pocas developers junior tienen esto en el stack.</p>
            </div>
            <div className={styles.aCard}>
              <i className="ti ti-server" />
              <div className={styles.aCardTitle}>Full stack cuando hace falta</div>
              <p>Aunque el frontend es mi foco, tengo base en Java, Spring Boot y SQL. Puedo leer el backend sin depender de nadie para ello.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROYECTOS ── */}
      <section className={`${styles.sec} ${styles.secAlt}`} id="proyectos">
        <p className={`${styles.eyebrow} rv`}>02 · Proyectos</p>
        <div className={styles.projIntro}>
          <h2 className={`${styles.sTitle} rv d1`} style={{ marginBottom: 0 }}>
            Proyectos que<br /><em>hablan por sí solos.</em>
          </h2>
          <div className={`${styles.projStats} rv d2`}>
            <div className={styles.pstat}><span className={styles.pstatNum}>4</span><span className={styles.pstatLabel}>Proyectos</span></div>
            <div className={styles.pstat}><span className={styles.pstatNum}>100%</span><span className={styles.pstatLabel}>Responsive</span></div>
            <div className={styles.pstat}><span className={styles.pstatNum}>2026</span><span className={styles.pstatLabel}>En activo</span></div>
          </div>
        </div>
        <div className={styles.projGrid}>
          {projects.map((p, i) => (
            <Link
              to={p.slug}
              key={p.id}
              className={`${styles.projCard} rv`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.projCardTop}>
                <span className={styles.projBadge}>{p.badge}</span>
                <span className={styles.projYear}>{p.year}</span>
              </div>
              <div className={styles.projCardMid}>
                <h3 className={styles.projTitle}>{p.title}</h3>
                <p className={styles.projSub}>{p.sub}</p>
              </div>
              <p className={styles.projDesc}>{p.desc}</p>
              <div className={styles.projCardFoot}>
                <div className={styles.projChips}>
                  {p.chips.slice(0, 3).map(c => (
                    <span key={c} className={styles.pChip}>{c}</span>
                  ))}
                  {p.chips.length > 3 && (
                    <span className={styles.pChip}>+{p.chips.length - 3}</span>
                  )}
                </div>
                <span className={styles.projArrow}>
                  Ver proyecto <i className="ti ti-arrow-right" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── STACK ── */}
      <section className={`${styles.sec} ${styles.secDark}`} id="stack">
        <p className={`${styles.eyebrow} rv`}>03 · Stack técnico</p>
        <h2 className={`${styles.sTitle} rv d1`}>
          Las herramientas<br /><em>no son el fin</em>, son el medio.
        </h2>
        <div className={`${styles.stackRows} rv d2`}>
          {[
            { cat: 'Frontend',     chips: ['HTML5','CSS3','JavaScript','React','Vite'], hl: [0,1,2,3] },
            { cat: 'CMS & Ecomm',  chips: ['WordPress','WooCommerce','Elementor'],      hl: [0,1] },
            { cat: 'SEO técnico',  chips: ['SEO On-Page','JSON-LD','Core Web Vitals','Rank Math','Meta Tags','GEO','Schema.org'], hl: [0,1,2,3,4,5] },
            { cat: 'Backend',      chips: ['Java','Spring Boot','C#','Python','SQL / MySQL'], hl: [] },
            { cat: 'Herramientas', chips: ['Git','GitHub','VS Code','IntelliJ','Vercel'], hl: [] },
          ].map(row => (
            <div key={row.cat} className={styles.stackRow}>
              <span className={styles.rowCat}>{row.cat}</span>
              <div className={styles.rowChips}>
                {row.chips.map((c, i) => (
                  <span key={c} className={`${styles.sChip} ${row.hl.includes(i) ? styles.hl : ''}`}>{c}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCIA ── */}
      <section className={styles.sec} id="experiencia">
        <p className={`${styles.eyebrow} rv`}>04 · Experiencia</p>
        <h2 className={`${styles.sTitle} rv d1`}>
          En producción real,<br /><em>no en sandbox.</em>
        </h2>
        {[
          {
            period: 'Ene — May 2026', type: 'Prácticas · Remoto',
            role: 'Desarrolladora Web', company: 'IP10 · Agencia Digital',
            desc: 'Integrada en el equipo técnico de una agencia especializada en SEO, GEO y e-commerce. Proyectos activos de clientes: mantenimiento WordPress/Elementor, configuración WooCommerce, implementación JSON-LD, optimización Core Web Vitals y estrategias GEO.',
            chips: ['WordPress','WooCommerce','SEO técnico','JSON-LD','Core Web Vitals','GEO','Elementor'],
          },
          {
            period: '2024 — 2026', type: 'Formación · Huelva',
            role: 'Técnico Superior en DAM', company: 'IES La Marisma',
            desc: 'Desarrollo de Aplicaciones Multiplataforma. Formación full stack: frontend con HTML5, CSS3, JavaScript y React; backend con Java, Spring Boot, C# y Python; bases de datos SQL/MySQL.',
            chips: ['React','JavaScript','Java','Spring Boot','SQL','Python','Git'],
          },
        ].map((exp, i) => (
          <div key={i} className={`${styles.expEntry} rv`} style={{ transitionDelay: `${i * 0.12}s` }}>
            <div>
              <div className={styles.expPeriod}>{exp.period}</div>
              <div className={styles.expType}>{exp.type}</div>
            </div>
            <div>
              <div className={styles.expRole}>{exp.role}</div>
              <div className={styles.expCo}>{exp.company}</div>
              <p className={styles.expDesc}>{exp.desc}</p>
              <div className={styles.expChips}>
                {exp.chips.map(c => <span key={c} className={styles.eChip}>{c}</span>)}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ── CONTACTO ── */}
      <section className={`${styles.sec} ${styles.contactSec}`} id="contacto">
        <p className={`${styles.eyebrow} rv`}>05 · Contacto</p>
        <h2 className={`${styles.sTitle} rv d1`}>
          ¿Construimos<br /><em>algo juntos</em>?
        </h2>
        <p className={`${styles.contactSub} rv d2`}>
          Disponible para trabajo en empresa o proyectos freelance. Remoto o híbrido desde Huelva.
        </p>
        <div className={`${styles.contactBtns} rv d3`}>
          <a href="mailto:rocio.garcia.mora02@gmail.com" className={styles.cBtn}><i className="ti ti-mail" />rocio.garcia.mora02@gmail.com</a>
          <a href="tel:+34622337967" className={styles.cBtn}><i className="ti ti-phone" />+34 622 33 79 67</a>
          <a href="https://linkedin.com/in/rociiogarciia" target="_blank" rel="noreferrer" className={styles.cBtn}><i className="ti ti-brand-linkedin" />LinkedIn</a>
          <a href="https://github.com/rociiomoraa" target="_blank" rel="noreferrer" className={styles.cBtn}><i className="ti ti-brand-github" />GitHub</a>
          <a href="/cv-rocio-garcia.pdf" download="CV_Rocio_Garcia_Mora.pdf" className={styles.cBtn}>
            <i className="ti ti-download" />Descargar CV
          </a>
        </div>
        <div className={`${styles.contactFoot} rv d4`}>
          <span>Rocío García Mora · 2026</span>
          <span>Huelva, Andalucía</span>
          <span>Disponible en remoto o híbrido</span>
        </div>
      </section>
    </>
  )
}