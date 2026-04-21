import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProfile } from "../api/authService";
import { useAuth } from "../hooks/useAuth";

const mockReviews = [
  {
    id: 1,
    game: "Elden Ring",
    score: "9.8",
    text: "Una obra maestra absoluta. Cada rincón del Entretierras esconde una historia.",
    date: "16 Abr 2025",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
  },
  {
    id: 2,
    game: "Hollow Knight",
    score: "9.1",
    text: "Plataformas en su máxima expresión. Un mundo oscuro y fascinante.",
    date: "3 Mar 2025",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.jpg",
  },
  {
    id: 3,
    game: "Sekiro",
    score: "9.5",
    text: "Difícil pero increíblemente satisfactorio. El combate es pura poesía.",
    date: "12 Feb 2025",
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vd5.jpg",
  },
];

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    getProfile()
      .then(setProfileData)
      .catch(() => setProfileData(null));
  }, [isAuthenticated, navigate]);

  const displayUser = profileData || user;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <main className="profile-page">

      {/* ── Banner con imagen de fondo ── */}
      <div className="profile-banner">
        <div className="profile-banner-bg">
          <img src="/homeBackground.webp" alt="" />
          <div className="profile-banner-overlay" />
        </div>
        <div className="profile-banner-content">
          <div className="profile-avatar">
            <span className="profile-avatar-initial">
              {displayUser?.username?.[0]?.toUpperCase() ?? "?"}
            </span>
          </div>
          <div className="profile-banner-info">
            <p className="profile-eyebrow">Perfil de usuario</p>
            <h1 className="profile-username">{displayUser?.username ?? "Usuario"}</h1>
            <p className="profile-email">{displayUser?.email ?? ""}</p>
          </div>
          <button className="profile-logout-btn" onClick={handleLogout}>
            Cerrar sesión →
          </button>
        </div>
      </div>

      {/* ── Barra de estadísticas ── */}
      <div className="profile-stats-bar">
        <div className="profile-stats-inner">
          <div className="profile-stat">
            <span className="profile-stat-value">{mockReviews.length}</span>
            <span className="profile-stat-label">Reseñas</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">6</span>
            <span className="profile-stat-label">Juegos</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">9.4</span>
            <span className="profile-stat-label">Media</span>
          </div>
        </div>
      </div>

      {/* ── Lista de reseñas ── */}
      <section className="profile-reviews">
        <div className="profile-reviews-inner">
          <div className="profile-reviews-header">
            <h2 className="section-heading">Mis reseñas</h2>
            <Link to="/search" className="text-link">Ver todos →</Link>
          </div>

          <div className="profile-reviews-list">
            {mockReviews.map((r) => (
              <article key={r.id} className="profile-review-card">
                <div className="prc-cover">
                  <img src={r.img} alt={r.game} />
                </div>
                <div className="prc-body">
                  <p className="prc-game">{r.game}</p>
                  <p className="prc-text">"{r.text}"</p>
                  <div className="prc-meta">
                    <span className="prc-score">{r.score}</span>
                    <span className="prc-date">{r.date}</span>
                  </div>
                </div>
                <Link to={`/game/${r.id}`} className="prc-arrow" aria-label={`Ver ${r.game}`}>
                  →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section className="profile-cta">
        <div className="profile-cta-inner">
          <p className="profile-cta-text">¿Qué jugaste últimamente?</p>
          <Link to="/search" className="btn-ghost">Buscar juego →</Link>
        </div>
      </section>

    </main>
  );
}
