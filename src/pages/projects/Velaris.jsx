import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './ProjectPage.module.css'
import vStyles from './Velaris.module.css'

export default function Velaris() {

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
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.07 })
    document.querySelectorAll('.rv').forEach(el => obs.observe(el))
    setTimeout(() => document.querySelectorAll(`.${styles.hero} .rv`).forEach(el => el.classList.add('in')), 80)
    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf); obs.disconnect() }
  }, [])

  const stack = ['React 19','Vite 8','Spring Boot 3.2','Java','PostgreSQL 16','Docker Compose','JWT + BCrypt','LLaMA 3.3 70B','Groq API','Flyway','Leaflet','Recharts','Thymeleaf','PWA','Nginx','Swagger UI','2026']

  return (
    <>
      <div id="c-dot" />
      <div id="c-ring" />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGhost} aria-hidden="true">V</div>
        <div className={styles.heroBreadcrumb}>
          <Link to="/">Inicio</Link>
          <i className="ti ti-chevron-right" />
          <Link to="/#proyectos">Proyectos</Link>
          <i className="ti ti-chevron-right" />
          <span>Velaris</span>
        </div>
        <span className={`${styles.heroBadge} rv`}>TFG · DAM · Full Stack + IA</span>
        <h1 className={`${styles.heroTitle} rv d1`}>Velaris</h1>
        <p className={`${styles.heroSub} rv d2`}>
          Plataforma de viajes inteligente con asistente de IA conversacional.<br />
          Arquitectura full stack con React 19, Spring Boot, PostgreSQL y Docker.
        </p>
        <div className={`${styles.heroBtns} rv d3`}>
          <a href="https://velaris-app.vercel.app" target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.btnFilled}`}>
            <i className="ti ti-external-link" /> Ver proyecto en vivo
          </a>
          <a href="https://esenciastudio.es/portfolio/velaris/" target="_blank" rel="noreferrer" className={styles.btn}>
            <i className="ti ti-eye" /> Case study completo
          </a>
        </div>
        <div className={`${styles.heroStats} rv d4`}>
          <div className={styles.hStat}><span className={styles.hStatNum}>3</span><span className={styles.hStatLabel}>Servicios Docker</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>15+</span><span className={styles.hStatLabel}>Rutas funcionales</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>LLaMA</span><span className={styles.hStatLabel}>3.3 70B · Groq API</span></div>
          <div className={styles.hStat}><span className={styles.hStatNum}>PWA</span><span className={styles.hStatLabel}>Instalable como app</span></div>
        </div>
      </section>

      {/* ── EL RETO ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>01 · El reto</p>
          <h2 className={`${styles.sTitle} rv d1`}>Más que filtrar fechas.<br /><em>Entender al viajero.</em></h2>
          <div className={`${vStyles.retoGrid} rv d2`}>
            <div>
              <p className={vStyles.bodyMuted}>Las plataformas de viajes existentes tratan al usuario como un buscador: introduce fechas, precio y destino, y elige entre una lista. <strong>Velaris parte de una premisa diferente</strong> — ¿y si la plataforma te entendiera a ti?</p>
              <p className={vStyles.bodyMuted} style={{marginTop:'16px'}}>El reto era construir un sistema completo de extremo a extremo: desde el modelo de datos hasta la interfaz, pasando por la seguridad, la IA, los emails transaccionales y el despliegue en producción. <strong>Todo desarrollado en solitario como Trabajo de Fin de Grado.</strong></p>
              <blockquote className={styles.quote}>"Una plataforma que no filtra viajes. Recomienda experiencias."</blockquote>
            </div>
            <div className={vStyles.imgWrap}>
              <img src="https://esenciastudio.es/wp-content/uploads/2026/05/Velaris-—-Explorador-de-destinos-scaled.png" alt="Página de inicio de Velaris mostrando destinos destacados" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ── VERA ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>02 · El corazón del proyecto</p>
          <h2 className={`${styles.sTitle} rv d1`}>Vera, la IA que<br /><em>viaja contigo.</em></h2>
          <p className={`${vStyles.bodyMutedDark} rv d2`}>Vera no es un chatbot de respuestas predefinidas. Es un asistente conversacional real impulsado por <strong style={{color:'rgba(253,246,248,0.85)'}}>LLaMA 3.3 70B a través de la API de Groq</strong>, con historial persistente por usuario, contexto de toda la plataforma y personalidad propia.</p>

          <div className={`${vStyles.veraGrid} rv d3`}>
            <div>
              <div className={vStyles.veraSpecs}>
                <div className={vStyles.veraSpec}><i className="ti ti-cpu" /><div><strong>LLaMA 3.3 70B</strong><span>Modelo de última generación vía Groq API</span></div></div>
                <div className={vStyles.veraSpec}><i className="ti ti-history" /><div><strong>Historial persistente</strong><span>Contexto de 6 mensajes anteriores en BD</span></div></div>
                <div className={vStyles.veraSpec}><i className="ti ti-map" /><div><strong>Catálogo completo</strong><span>Conoce destinos, precios y disponibilidad</span></div></div>
                <div className={vStyles.veraSpec}><i className="ti ti-shield-check" /><div><strong>Fallback amigable</strong><span>Respuesta controlada ante cualquier fallo</span></div></div>
              </div>
            </div>
            <div className={vStyles.veraChat}>
              <div className={vStyles.veraChatHeader}>
                <div className={vStyles.veraAvatar}>V</div>
                <div><strong>Vera</strong><span>Asistente IA · LLaMA 3.3 70B</span></div>
              </div>
              <div className={vStyles.veraChatBody}>
                <div className={vStyles.bubbleVera}>¡Hola! Soy Vera, tu asistente de viajes. ¿A dónde te gustaría escaparte?</div>
                <div className={vStyles.bubbleUser}>Quiero algo tranquilo, con playa, menos de 1000€ y en septiembre.</div>
                <div className={vStyles.bubbleVera}>Perfecto para septiembre. Te recomiendo Menorca o el Algarve — temporada baja, precios ajustados y playas de ensueño. ¿Prefieres vuelo incluido o solo hotel?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARQUITECTURA ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>03 · Arquitectura</p>
          <h2 className={`${styles.sTitle} rv d1`}>Monorepo de dos capas.<br /><em>Tres servicios Docker.</em></h2>
          <p className={`${vStyles.bodyMuted} rv d2`}>Arquitectura de producción real: frontend, backend y base de datos orquestados con <strong>Docker Compose</strong>, comunicados en red bridge interna, con healthcheck antes de arrancar el backend y proxy Nginx entre capas.</p>
          <div className={`${vStyles.archGrid} rv d3`}>
            {[
              {
                badge: 'Frontend', name: 'React 19 + Vite', port: 'Puerto 3000 · Nginx',
                icon: 'ti-brand-react',
                items: ['React Router DOM v7','Axios + interceptores JWT','Leaflet · mapas interactivos','Recharts · gráficas admin','PWA · Service Worker','canvas-confetti al reservar']
              },
              {
                badge: 'Backend', name: 'Spring Boot 3.2', port: 'Puerto 8080 · Java',
                icon: 'ti-leaf',
                items: ['Spring Security + JWT','Spring Data JPA + Hibernate','Flyway · migraciones V1→V10','Spring Cache · catálogo','Spring Mail · Thymeleaf','Swagger UI · /swagger-ui.html']
              },
              {
                badge: 'Base de datos', name: 'PostgreSQL 16', port: 'Puerto 5436 · Alpine',
                icon: 'ti-database',
                items: ['5 tablas relacionales','pg_trgm · búsqueda trigram','Índices en price, date, status','Volumen persistente Docker','Healthcheck pre-backend','Red bridge velaris-net']
              },
            ].map(layer => (
              <div key={layer.badge} className={vStyles.archLayer}>
                <span className={vStyles.archBadge}><i className={`ti ${layer.icon}`} />{layer.badge}</span>
                <div className={vStyles.archName}>{layer.name}</div>
                <div className={vStyles.archPort}>{layer.port}</div>
                <ul className={vStyles.archItems}>
                  {layer.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STACK ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>04 · Stack técnico</p>
          <h2 className={`${styles.sTitle} rv d1`}>Cada tecnología,<br /><em>elegida con criterio.</em></h2>
          <p className={`${vStyles.bodyMuted} rv d2`}>No un tutorial con scaffolding. Cada decisión tiene una razón: <strong>JWT sobre cookies por arquitectura stateless, Flyway para migraciones versionadas, Groq por latencia en inferencia, Docker para reproducibilidad total.</strong></p>
          <div className={`${vStyles.stackGrid} rv d3`}>
            {[
              { icon: 'ti-brand-react',    name: 'React 19 + Vite 8',    desc: 'Componentes funcionales, hooks modernos y routing con React Router v7. Build optimizado con Vite.' },
              { icon: 'ti-leaf',           name: 'Spring Boot 3.2',       desc: 'API REST completa con Spring MVC, Spring Data JPA, Spring Security y documentación OpenAPI/Swagger.' },
              { icon: 'ti-database',       name: 'PostgreSQL 16',         desc: 'Base de datos relacional con búsqueda trigram (pg_trgm), índices optimizados y migraciones Flyway V1→V10.' },
              { icon: 'ti-brand-docker',   name: 'Docker Compose',        desc: '3 servicios orquestados: frontend (Nginx), backend (Java) y PostgreSQL en red bridge interna velaris-net.' },
              { icon: 'ti-brain',          name: 'LLaMA 3.3 · Groq',      desc: 'Modelo 70B vía API OpenAI-compatible de Groq. Historial persistente en BD y respuesta en milisegundos.' },
              { icon: 'ti-map-2',          name: 'Leaflet + Recharts',    desc: 'Mapas interactivos de destinos y gráficas del panel de administración en tiempo real.' },
            ].map(card => (
              <div key={card.name} className={vStyles.stackCard}>
                <i className={`ti ${card.icon}`} />
                <strong>{card.name}</strong>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEGURIDAD ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>05 · Seguridad</p>
          <h2 className={`${styles.sTitle} rv d1`}>Producción desde<br /><em>el primer día.</em></h2>
          <p className={`${vStyles.bodyMutedDark} rv d2`}>La seguridad no fue un añadido al final. Está integrada en la arquitectura desde el diseño: <strong style={{color:'rgba(253,246,248,0.85)'}}>sesión stateless, contraseñas hasheadas, rate limiting por IP y endpoints protegidos por rol.</strong></p>
          <div className={`${vStyles.securityGrid} rv d3`}>
            {[
              { icon: 'ti-shield', name: 'JWT · 24h de expiración', desc: 'Tokens firmados con secreto configurable por variable de entorno. Sesión 100% stateless. Interceptor Axios para renovación automática.' },
              { icon: 'ti-lock', name: 'BCrypt · contraseñas', desc: 'Hashing con BCrypt en todas las contraseñas. Nunca almacenadas en texto plano. Validación siempre en backend.' },
              { icon: 'ti-shield-check', name: 'Rate limiting por IP', desc: 'LoginAttemptService bloquea por IP tras demasiados intentos fallidos. Mensaje personalizado con segundos restantes.' },
              { icon: 'ti-users', name: 'Control de roles', desc: 'Roles USER y ADMIN. /api/admin/** exclusivo para administradores. Todo lo demás requiere autenticación explícita.' },
            ].map(item => (
              <div key={item.name} className={vStyles.securityItem}>
                <div className={vStyles.securityIcon}><i className={`ti ${item.icon}`} /></div>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUNCIONALIDADES ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>06 · Funcionalidades</p>
          <h2 className={`${styles.sTitle} rv d1`}>Tres niveles de<br /><em>experiencia de usuario.</em></h2>
          <p className={`${vStyles.bodyMuted} rv d2`}>Velaris distingue tres perfiles con acceso y capacidades diferentes. <strong>Cada capa está protegida, documentada y probada</strong> — desde el visitante anónimo hasta el administrador con dashboard completo.</p>
          <div className={`${vStyles.rolesGrid} rv d3`}>
            {[
              {
                icon: 'ti-world', title: 'Sin cuenta', sub: 'Acceso público',
                items: ['Explorar viajes, vuelos y escapadas','Ver detalle de cualquier producto','Chatear con Vera sin autenticación','Ver reseñas de otros usuarios','Registro e inicio de sesión']
              },
              {
                icon: 'ti-user-check', title: 'Usuario registrado', sub: 'Acceso autenticado', accent: true,
                items: ['Reservar con checkout y confetti','Gestionar y cancelar reservas','Favoritos — guardar y eliminar','Escribir reseñas con sentimiento','Recomendaciones personalizadas IA','Historial de conversación con Vera','Editar perfil y cambiar contraseña']
              },
              {
                icon: 'ti-shield', title: 'Administrador', sub: 'Panel completo',
                items: ['CRUD completo de viajes y vuelos','Dashboard con KPIs y gráficas','Gestión de usuarios y roles','Estadísticas de reservas','Geocodificación de destinos','Endpoint exclusivo /api/admin/**']
              },
            ].map(role => (
              <div key={role.title} className={`${vStyles.roleCard} ${role.accent ? vStyles.roleCardAccent : ''}`}>
                <div className={vStyles.roleHeader}>
                  <i className={`ti ${role.icon}`} />
                  <span>{role.title}</span>
                  <em>{role.sub}</em>
                </div>
                <ul>
                  {role.items.map(item => (
                    <li key={item}><i className="ti ti-check" />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADMIN PANEL ── */}
      <section className={`${styles.sec} ${styles.secAlt}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>07 · Panel de administración</p>
          <h2 className={`${styles.sTitle} rv d1`}>Dashboard con<br /><em>datos reales.</em></h2>
          <div className={`${vStyles.retoGrid} rv d2`}>
            <div>
              <p className={vStyles.bodyMuted}>El panel de admin no es una pantalla estática. Tiene <strong>gráficas en tiempo real con Recharts</strong>, gestión completa del catálogo, control de usuarios y geocodificación de destinos para el mapa interactivo.</p>
              <p className={vStyles.bodyMuted} style={{marginTop:'16px'}}>Cada endpoint de administración está protegido por rol ADMIN a nivel de Spring Security — no solo en el frontend, también en el backend.</p>
            </div>
            <div className={vStyles.imgWrap}>
              <img src="https://esenciastudio.es/wp-content/uploads/2026/05/Velaris-—-Panel-de-administracion.png" alt="Panel de administración de Velaris con KPIs y gráficas" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ── EMAILS ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>08 · Emails transaccionales</p>
          <h2 className={`${styles.sTitle} rv d1`}>Tres plantillas.<br /><em>HTML con Thymeleaf.</em></h2>
          <p className={`${vStyles.bodyMuted} rv d2`}>Velaris envía emails reales via <strong>SMTP Gmail con STARTTLS</strong>. Cada acción relevante dispara una plantilla HTML diseñada con Thymeleaf — no texto plano, emails con estilo.</p>
          <div className={`${vStyles.emailGrid} rv d3`}>
            <div className={vStyles.emailCard}>
              <span className={vStyles.emailDot} style={{background:'var(--rose)'}} />
              <strong>Bienvenida</strong>
              <p>Se envía al registrarse. Presenta la plataforma e invita a explorar destinos y hablar con Vera.</p>
            </div>
            <div className={vStyles.emailCard}>
              <span className={vStyles.emailDot} style={{background:'#22c55e'}} />
              <strong>Confirmación de reserva</strong>
              <p>Incluye detalles del viaje, fechas, número de viajeros y precio total. Se envía tras el checkout.</p>
            </div>
            <div className={vStyles.emailCard}>
              <span className={vStyles.emailDot} style={{background:'#ef4444'}} />
              <strong>Cancelación de reserva</strong>
              <p>Notifica la cancelación con los datos del viaje cancelado y opciones para volver a reservar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PWA ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>09 · Progressive Web App</p>
          <h2 className={`${styles.sTitle} rv d1`}>Instalable como<br /><em>app nativa.</em></h2>
          <p className={`${vStyles.bodyMutedDark} rv d2`}>Velaris no es solo una web. Es una <strong style={{color:'rgba(253,246,248,0.85)'}}>PWA completa con Service Worker, manifest.json y shortcuts directos</strong> desde el icono de la app — sin pasar por el navegador.</p>
          <div className={`${vStyles.pwaCard} rv d3`}>
            <div>
              <p className={vStyles.pwaLabel}>PWA · Progressive Web App</p>
              <h3 className={vStyles.pwaTitle}>Velaris en tu<br /><em>pantalla de inicio</em></h3>
              <p className={vStyles.pwaText}>Manifest con nombre completo, iconos 192×512px, theme color <strong>#1C4E78</strong>, orientación portrait y categorías travel + lifestyle. Service Worker para funcionamiento offline parcial.</p>
            </div>
            <div className={vStyles.pwaShortcuts}>
              {['Destinos','Vuelos','Escapadas','Vera IA'].map(s => (
                <span key={s} className={vStyles.pwaShortcut}><i className="ti ti-arrow-right" />{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DISEÑO VISUAL ── */}
      <section className={styles.sec}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>10 · Diseño visual</p>
          <h2 className={`${styles.sTitle} rv d1`}>Agencia de lujo.<br /><em>Estética premium.</em></h2>
          <div className={`${vStyles.retoGrid} rv d2`}>
            <div>
              <p className={vStyles.bodyMuted}>Velaris no tiene el aspecto de un proyecto de estudiante. Tiene el aspecto de una <strong>agencia de viajes premium</strong> — fondos con fotografías a pantalla completa, overlays degradados oscuros, tipografía editorial y animaciones sutiles.</p>
              <p className={vStyles.bodyMuted} style={{marginTop:'16px'}}>Playfair Display para títulos de impacto + Inter para UI limpia y legible. Grids responsivos con clamp() en tipografía, badges pill y mapa interactivo con Leaflet.</p>
              <div className={vStyles.palette}>
                <div className={vStyles.swatch}><span className={vStyles.swatchColor} style={{background:'#1C4E78'}} /><span>Marino</span><code>#1C4E78</code></div>
                <div className={vStyles.swatch}><span className={vStyles.swatchColor} style={{background:'#FAFAF8', border:'1px solid #ddd'}} /><span>Paper</span><code>#FAFAF8</code></div>
                <div className={vStyles.swatch}><span className={vStyles.swatchColor} style={{background:'#18141F'}} /><span>Ink</span><code>#18141F</code></div>
              </div>
            </div>
            <div className={vStyles.imgWrap}>
              <img src="https://esenciastudio.es/wp-content/uploads/2026/05/Velaris-—-Ficha-de-viaje.png" alt="Detalle del diseño visual de Velaris" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

{/* ── IFRAME EN VIVO ── */}
<section className={`${styles.sec} ${styles.secAlt}`}>
  <div className={styles.secInner}>
    <p className={`${styles.eyebrow} rv`}>11 · Plataforma en producción</p>
    <h2 className={`${styles.sTitle} rv d1`}>Pruébala<br /><em>en vivo.</em></h2>
    <p className={`${vStyles.bodyMuted} rv d2`}>Velaris desplegada en Vercel — navega, busca destinos, habla con Vera y explora el checkout completo.</p>
  </div>
  <div className={styles.iframeSection}>
    <div className={`${styles.iframeWrap} rv`}>
      <div className={styles.iframeBrowser}>
        <div className={styles.browserBar}>
          <div className={styles.browserDots}><span /><span /><span /></div>
          <div className={styles.browserUrl}><i className="ti ti-lock" />velaris-app.vercel.app</div>
          <a href="https://velaris-app.vercel.app" target="_blank" rel="noreferrer" className={styles.browserOpen}><i className="ti ti-external-link" /></a>
        </div>
        <iframe src="https://velaris-app.vercel.app" title="Velaris en producción" loading="lazy" />
      </div>
    </div>
  </div>
</section>

      {/* ── STACK CHIPS ── */}
      <section className={`${styles.sec} ${styles.secDark}`}>
        <div className={styles.secInner}>
          <p className={`${styles.eyebrow} rv`}>12 · Tecnologías</p>
          <div className={`${styles.stackWrap} rv d1`}>
            {stack.map(s => <span key={s} className={styles.stackChip}>{s}</span>)}
          </div>
        </div>
      </section>

      {/* ── NAV ── */}
      <section className={styles.projNav}>
        <Link to="/#proyectos" className={styles.projNavBack}><i className="ti ti-arrow-left" /> Todos los proyectos</Link>
        <Link to="/proyectos/hecate-viajes" className={styles.projNavNext}>Siguiente: Hécate Viajes <i className="ti ti-arrow-right" /></Link>
      </section>
    </>
  )
}