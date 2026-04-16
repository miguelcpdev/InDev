import { Link } from "react-router-dom";

const recentGames = [
  { id: 1, title: "Dark Souls III",   genre: "Souls-like",   score: "9.4", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vcx.jpg" },
  { id: 2, title: "Elden Ring",       genre: "RPG",          score: "9.8", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg" },
  { id: 3, title: "Hollow Knight",    genre: "Metroidvania", score: "9.1", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.jpg" },
  { id: 4, title: "Sekiro",           genre: "Action RPG",   score: "9.5", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vd5.jpg" },
  { id: 5, title: "Blasphemous",      genre: "Metroidvania", score: "8.7", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co20y1.jpg" },
  { id: 6, title: "Lies of P",        genre: "Souls-like",   score: "8.9", img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xkk.jpg" },
];

const events = [
  { date: "16 Abr", title: "Elden Ring — Shadow of the Erdtree", detail: "DLC de referencia · 9.7 / 10" },
  { date: "3 Mar",  title: "Avowed — Reseña completa",           detail: "Obsidian regresa a la fantasía épica" },
  { date: "12 Feb", title: "Monster Hunter Wilds — Análisis",    detail: "La caza evoluciona · 9.0 / 10" },
  { date: "28 Ene", title: "Hollow Knight: Silksong — Preview",  detail: "Manos al mando · impresiones" },
];

const pullQuote = {
  text: "Elden Ring no es solo un videojuego, es un recordatorio de por qué amamos este medio. Cada rincón del Entretierras es un poema oscuro escrito en piedra y fuego.",
  author: "Argos",
  role: "Editor · FireLink",
  game: "Elden Ring",
};

export default function Home() {
  return (
    <main className="home">

      {/* ════════════════════════════════
          1. HERO — título apilado enorme
          ════════════════════════════════ */}
      <section className="hero">
        <div className="hero-text">
          <h1 className="hero-h1">
            <span className="hero-line">Fire</span>
            <span className="hero-line">Link</span>
          </h1>
          <p className="hero-sub">
            Reseña. Comparte. Descubre.<br />
            Tu comunidad de videojuegos.
          </p>
          <Link to="/search" className="hero-cta">
            Explorar <span aria-hidden="true">↓</span>
          </Link>
        </div>

        {/* Imagen hero a sangre */}
        <div className="hero-img-wrap">
          <img src="/homeBackground.webp" alt="FireLink" className="hero-img" />
          <div className="hero-img-vignette" />
        </div>
      </section>

      {/* ════════════════════════════════
          2. ACERCA — texto + imagen
          ════════════════════════════════ */}
      <section className="about-section">
        <div className="about-text">
          <h2 className="section-heading">Biografía</h2>
          <p>
            FireLink nace de la hoguera. Como el fuego que une a los viajeros en la oscuridad,
            esta plataforma reúne a quienes comparten la pasión por los mundos virtuales.
          </p>
          <p>
            Aquí encontrarás reseñas honestas, debates encendidos y una comunidad
            que entiende que cada partida es una historia que merece ser contada.
          </p>
          <Link to="/register" className="text-link">Únete →</Link>
        </div>
        <div className="about-img-wrap">
          <img src="/homeBackground.webp" alt="" className="about-img" />
        </div>
      </section>

      {/* ════════════════════════════════
          3. TIRA DE PORTADAS — scroll horizontal
          ════════════════════════════════ */}
      <div className="covers-strip" aria-label="Últimas reseñas">
        <div className="covers-track">
          {[...recentGames, ...recentGames].map((g, i) => (
            <Link to={`/game/${g.id}`} key={i} className="cover-item">
              <img src={g.img} alt={g.title} />
            </Link>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          4. RESEÑAS RECIENTES — lista editorial
          ════════════════════════════════ */}
      <section className="events-section">
        <div className="events-header">
          <h2 className="section-heading">Reseñas recientes</h2>
          <span className="events-year">2025</span>
        </div>
        <ul className="events-list" role="list">
          {events.map((ev, i) => (
            <li key={i} className="event-row">
              <span className="event-date">{ev.date}</span>
              <span className="event-divider" aria-hidden="true">—</span>
              <div className="event-info">
                <span className="event-title">{ev.title}</span>
                <span className="event-detail">{ev.detail}</span>
              </div>
              <Link to="/search" className="event-link">ver →</Link>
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
          <h2 className="feature-heading">Cada reseña,<br />una historia</h2>
          <p>
            En FireLink, una reseña no es solo una puntuación.
            Es una conversación entre el jugador y el mundo que exploró.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════
          6. JUEGOS DESTACADOS — grid de portadas
          ════════════════════════════════ */}
      <section className="spotlight-section">
        <div className="spotlight-header">
          <p className="spotlight-counter">0 — {recentGames.length}</p>
          <p className="spotlight-label">destacados</p>
        </div>
        <div className="spotlight-grid">
          {recentGames.map((g) => (
            <Link to={`/game/${g.id}`} key={g.id} className="spotlight-card">
              <div className="spotlight-img">
                <img src={g.img} alt={g.title} />
              </div>
              <div className="spotlight-info">
                <p className="spotlight-genre">{g.genre}</p>
                <p className="spotlight-title">{g.title}</p>
                <p className="spotlight-score">{g.score}</p>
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
            <span className="quote-sep" aria-hidden="true">·</span>
            <span className="quote-role">{pullQuote.role}</span>
            <span className="quote-sep" aria-hidden="true">·</span>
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
          <p className="footer-hero-text">Enciende tu hoguera</p>
          <Link to="/register" className="btn-ghost">Crear cuenta ↗</Link>
        </div>
      </section>

    </main>
  );
}
