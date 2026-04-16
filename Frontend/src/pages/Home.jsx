import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">

      {/* ══════════ HERO ══════════ */}
      <section className="hero">

        {/* Stripes — esquina superior izquierda */}
        <div className="hero-stripes" aria-hidden="true">
          <span className="stripe stripe--teal" />
          <span className="stripe stripe--red"  />
          <span className="stripe stripe--gold" />
        </div>

        {/* ── Columna izquierda ── */}
        <div className="hero-left">
          <h1 className="hero-title">
            <span className="hero-title-line">Fire</span>
            <span className="hero-title-line">Link</span>
          </h1>

          <div className="hero-label">
            <span className="hero-label-main">Comparte</span>
            <hr className="hero-label-divider" />
            <span className="hero-label-sub">CREA</span>
          </div>
        </div>

        {/* ── Collage derecha ── */}
        <div className="hero-collage" aria-hidden="true">
          {/* Fila 1: dos celdas rectangulares */}
          <div className="collage-cell collage-r1c1">
            <img src="/homeBackground.webp" alt="" style={{ objectPosition: "30% 20%" }} />
          </div>
          <div className="collage-cell collage-r1c2">
            <img src="/homeBackground.webp" alt="" style={{ objectPosition: "80% 15%" }} />
          </div>

          {/* Fila 2: círculo + rectángulo */}
          <div className="collage-cell collage-circle collage-r2c1">
            <img src="/homeBackground.webp" alt="" style={{ objectPosition: "10% 70%" }} />
          </div>
          <div className="collage-cell collage-r2c2">
            <img src="/homeBackground.webp" alt="" style={{ objectPosition: "55% 40%" }} />
          </div>

          {/* Fila 3: ancha */}
          <div className="collage-cell collage-r3">
            <img src="/homeBackground.webp" alt="" style={{ objectPosition: "50% 85%" }} />
          </div>
        </div>

      </section>

      {/* ══════════ LABEL BAR ══════════ */}
      <div className="label-bar">
        <span>Comparte</span>
        <span className="label-dot" />
        <span>Crea</span>
        <span className="label-dot" />
        <span>Reseña</span>
        <span className="label-dot" />
        <span>Descubre</span>
      </div>

      {/* ══════════ JUEGOS DESTACADOS ══════════ */}
      <section className="featured">
        <div className="featured-header">
          <h2 className="featured-title">Destacados</h2>
          <Link to="/search" className="featured-link">Ver todos →</Link>
        </div>

        <div className="featured-grid">
          {[
            { id: 1, title: "Dark Souls III", genre: "Souls-like",    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vcx.jpg" },
            { id: 2, title: "Elden Ring",     genre: "RPG",           img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg" },
            { id: 3, title: "Hollow Knight",  genre: "Metroidvania",  img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.jpg" },
            { id: 4, title: "Sekiro",         genre: "Action RPG",    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vd5.jpg" },
          ].map((game) => (
            <Link to={`/game/${game.id}`} key={game.id} className="game-tile">
              <div className="game-tile-img">
                <img src={game.img} alt={game.title} />
                <div className="game-tile-overlay">
                  <span className="game-tile-genre">{game.genre}</span>
                </div>
              </div>
              <div className="game-tile-info">
                <p className="game-tile-title">{game.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════ CTA BANNER ══════════ */}
      <section className="cta-banner">
        <div className="cta-banner-bg">
          <img src="/homeBackground.webp" alt="" />
        </div>
        <div className="cta-banner-overlay" />
        <div className="cta-stripes" aria-hidden="true">
          <span className="stripe stripe--teal" />
          <span className="stripe stripe--red"  />
          <span className="stripe stripe--gold" />
        </div>
        <div className="cta-content">
          <h2>¿Listo para encender la llama?</h2>
          <p>Únete a la comunidad y comparte tu pasión por los videojuegos.</p>
          <Link to="/register" className="btn btn--primary">Empezar ahora ↗</Link>
        </div>
      </section>

    </div>
  );
}
