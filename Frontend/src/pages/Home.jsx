import { Link } from "react-router-dom";

const recentProjects = [
  {
    id: 1,
    title: "Hollow Knight: Silksong",
    genre: "Metroidvania",
    phase: "Alpha",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.jpg",
  },
  {
    id: 2,
    title: "Blasphemous II",
    genre: "Metroidvania",
    phase: "Beta",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co20y1.jpg",
  },
  {
    id: 3,
    title: "Crowsworn",
    genre: "Acción/Plataformas",
    phase: "Pre-producción",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
  },
  {
    id: 4,
    title: "Sea of Stars",
    genre: "RPG por turnos",
    phase: "Lanzamiento cercano",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vd5.jpg",
  },
  {
    id: 5,
    title: "Earthblade",
    genre: "Acción/Metroidvania",
    phase: "Desarrollo activo",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xkk.jpg",
  },
  {
    id: 6,
    title: "Mina the Hollower",
    genre: "Aventura/Acción",
    phase: "Alpha",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vcx.jpg",
  },
];

const devlogs = [
  { date: "16 Abr", project: "Hollow Knight: Silksong", title: "Nuevo sistema de herramientas y progreso de combate" },
  { date: "3 Mar", project: "Earthblade", title: "Actualización de mecánicas: Sprint y Dash" },
  { date: "12 Feb", project: "Sea of Stars", title: "Terminando la integración de la banda sonora con Mitsuda" },
  { date: "28 Ene", project: "Crowsworn", title: "Buscando Animador 2D para unirse al equipo" },
];

const pullQuote = {
  text: "La verdadera innovación nace en la escasez de recursos y la absoluta libertad creativa. FireLink conecta esa libertad con quienes saben apreciarla.",
  author: "Elena M.",
  role: "Desarrolladora Indie",
  game: "Hollow Studio",
};

export default function Home() {
  return (
    <main className="home">
      {/* ════════════════════════════════
          1. HERO — caja a pantalla completa
          ════════════════════════════════ */}
      <section className="hero">
        <div className="hero-bg">
          <img src="/homeBackground.webp" alt="" className="hero-img" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <h1 className="hero-h1">
            <span className="hero-line">Fire</span>
            <span className="hero-line">Link</span>
          </h1>
          <p className="hero-sub" style={{ maxWidth: "700px", margin: "0 auto", paddingBottom: "2rem" }}>
            Descubre videojuegos indie en desarrollo. <br />
            Sigue de cerca a tus creadores favoritos, lee sus devlogs diarios
            <br /> y encuentra oportunidades para colaborar.
          </p>
          <Link to="/search" className="hero-cta">
            Explorar proyectos <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════
          2. ACERCA — texto + imagen
          ════════════════════════════════ */}
      <section className="about-section">
        <div className="about-text">
          <h2 className="section-heading">Nuestra Visión</h2>
          <p>
            FireLink es más que un repositorio de juegos; es un ecosistema vivo donde los desarrolladores indie pueden
            compartir su progreso mediante devlogs, y los jugadores pueden involucrarse desde el primer polígono.
          </p>
          <p>
            En un espacio alejado del ruido comercial, apoyamos la libertad creativa y damos visibilidad a equipos que
            necesitan atención genuina, feedback o colaboración activa.
          </p>
          <Link to="/register" className="text-link">
            Visibilidad para tu proyecto →
          </Link>
        </div>
        <div className="about-img-wrap">
          <img src="/homeBackground.webp" alt="" className="about-img" />
        </div>
      </section>

      {/* ════════════════════════════════
          3. TIRA DE PORTADAS — scroll horizontal
          ════════════════════════════════ */}
      <div className="covers-strip" aria-label="Proyectos activos">
        <div className="covers-track">
          {[...recentProjects, ...recentProjects].map((g, i) => (
            <Link to={`/game/${g.id}`} key={i} className="cover-item">
              <img src={g.img} alt={g.title} />
            </Link>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          4. DEVLOGS RECIENTES — lista editorial
          ════════════════════════════════ */}
      <section className="events-section">
        <div className="events-header">
          <h2 className="section-heading">Devlogs Recientes</h2>
          <span className="events-year">Actualizaciones de la comunidad</span>
        </div>
        <ul className="events-list" role="list">
          {devlogs.map((ev, i) => (
            <li key={i} className="event-row">
              <span className="event-date">{ev.date}</span>
              <span className="event-divider" aria-hidden="true">
                —
              </span>
              <div className="event-info">
                <span className="event-title">{ev.title}</span>
                <span className="event-detail">{ev.project}</span>
              </div>
              <Link to="/search" className="event-link">
                leer →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ════════════════════════════════
          5. FEATURE — imagen a sangre + texto
          ════════════════════════════════ */}
      <section className="feature-section">
        <div className="feature-img-wrap">
          <img src="/homeBackground.webp" alt="" />
          <div className="feature-overlay" />
        </div>
        <div className="feature-caption">
          <h2 className="feature-heading">
            Desarrollo a<br />
            puertas abiertas
          </h2>
          <p>
            Sigue cada fase del desarrollo, desde el prototipo hasta el lanzamiento. Conecta con los creadores y
            acompáñalos en la evolución de su obra.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════
          6. JUEGOS DESTACADOS — grid de portadas
          ════════════════════════════════ */}
      <section className="spotlight-section">
        <div className="spotlight-header">
          <p className="spotlight-counter">Explora {recentProjects.length} más</p>
          <p className="spotlight-label">Proyectos en foco</p>
        </div>
        <div className="spotlight-grid">
          {recentProjects.map((g) => (
            <Link to={`/game/${g.id}`} key={g.id} className="spotlight-card">
              <div className="spotlight-img">
                <img src={g.img} alt={g.title} />
              </div>
              <div className="spotlight-info">
                <p className="spotlight-genre">
                  {g.genre} · {g.phase}
                </p>
                <p className="spotlight-title">{g.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          7. PULL QUOTE — editorial
          ════════════════════════════════ */}
      <section className="quote-section">
        <div className="quote-rule" aria-hidden="true" />
        <blockquote className="pull-quote">
          <p className="quote-text">« {pullQuote.text} »</p>
          <footer className="quote-footer">
            <span className="quote-author">{pullQuote.author}</span>
            <span className="quote-sep" aria-hidden="true">
              ·
            </span>
            <span className="quote-role">{pullQuote.role}</span>
            <span className="quote-sep" aria-hidden="true">
              ·
            </span>
            <span className="quote-game">{pullQuote.game}</span>
          </footer>
        </blockquote>
      </section>

      {/* ════════════════════════════════
          8. FOOTER HERO — imagen a sangre
          ════════════════════════════════ */}
      <section className="footer-hero">
        <img src="/homeBackground.webp" alt="" className="footer-hero-img" />
        <div className="footer-hero-overlay" />
        <div className="footer-hero-content">
          <p className="footer-hero-text">Forma parte de la comunidad</p>
          <Link to="/register" className="btn-ghost">
            Unirse a FireLink ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
