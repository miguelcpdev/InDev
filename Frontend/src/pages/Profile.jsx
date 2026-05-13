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
  const [activeTab, setActiveTab] = useState("reviews"); // reviews, posts, settings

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
            <span className="profile-avatar-initial">{displayUser?.username?.[0]?.toUpperCase() ?? "?"}</span>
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

      {/* ── Tabs ── */}
      <div className="flex justify-center mt-6 border-b border-white/10 max-w-4xl mx-auto px-4">
        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-6 py-3 font-medium transition-colors ${activeTab === "reviews" ? "text-primary border-b-2 border-primary" : "text-white/60 hover:text-white"}`}>
          Mis Reseñas
        </button>
        <button
          onClick={() => setActiveTab("posts")}
          className={`px-6 py-3 font-medium transition-colors ${activeTab === "posts" ? "text-primary border-b-2 border-primary" : "text-white/60 hover:text-white"}`}>
          Publicaciones
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`px-6 py-3 font-medium transition-colors ${activeTab === "settings" ? "text-primary border-b-2 border-primary" : "text-white/60 hover:text-white"}`}>
          Ajustes
        </button>
      </div>

      <div className="max-w-4xl mx-auto min-h-[40vh] py-8">
        {/* ── Contenido: Mis Reseñas ── */}
        {activeTab === "reviews" && (
          <>
            {/* ── Barra de estadísticas ── */}
            <div className="profile-stats-bar mb-10">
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
                  <h2 className="section-heading">Mis reseñas recientes</h2>
                  <Link to="/search" className="text-link">
                    Ver todos →
                  </Link>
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
          </>
        )}

        {/* ── Contenido: Publicaciones (No implementado) ── */}
        {activeTab === "posts" && (
          <section className="px-4 text-center py-20">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-bold mb-2">Mis Publicaciones</h2>
            <p className="text-white/60 mb-6">Esta función aún no está disponible.</p>
            <button disabled className="btn-primary opacity-50 cursor-not-allowed">
              Crear nueva publicación
            </button>
          </section>
        )}

        {/* ── Contenido: Ajustes ── */}
        {activeTab === "settings" && (
          <section className="px-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-8">Ajustes del perfil</h2>

            <div className="space-y-8 max-w-xl mx-auto bg-dark/50 p-8 rounded-2xl border border-white/5">
              {/* Cambiar foto */}
              <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold overflow-hidden border-2 border-primary/50 relative group cursor-pointer">
                  {displayUser?.username?.[0]?.toUpperCase() ?? "?"}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-white uppercase tracking-widest">Editar</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-1">Foto de perfil</h3>
                  <p className="text-sm text-white/50 mb-3">Sube una nueva foto de avatar.</p>
                  <label className="btn-secondary text-sm cursor-pointer inline-block">
                    Seleccionar archivo
                    <input type="file" className="hidden" accept="image/*" />
                  </label>
                </div>
              </div>

              {/* Cambiar nombre */}
              <div className="space-y-4 pb-6 border-b border-white/5">
                <h3 className="font-medium">Información personal</h3>
                <div className="grid gap-2">
                  <label className="text-sm text-white/60">Nombre de usuario</label>
                  <input
                    type="text"
                    defaultValue={displayUser?.username ?? ""}
                    className="input-field max-w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm text-white/60">Correo electrónico</label>
                  <input
                    type="email"
                    defaultValue={displayUser?.email ?? ""}
                    className="input-field max-w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white opacity-50 cursor-not-allowed"
                    readOnly
                  />
                  <span className="text-xs text-primary">El correo electrónico no se puede cambiar.</span>
                </div>
              </div>

              {/* Privacidad */}
              <div className="space-y-4 pb-6 border-b border-white/5">
                <h3 className="font-medium">Privacidad</h3>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center h-5 mt-0.5">
                    <input type="checkbox" className="peer sr-only" defaultChecked />
                    <div className="w-10 h-5 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Perfil público</span>
                    <p className="text-xs text-white/50 mt-1">
                      Permitir que otros puedan ver mis reseñas y publicaciones.
                    </p>
                  </div>
                </label>
              </div>

              {/* Guardar */}
              <div className="flex justify-end gap-4 pt-2">
                <button className="btn-secondary" onClick={() => setActiveTab("reviews")}>
                  Cancelar
                </button>
                <button className="btn-primary" onClick={() => alert("Cambios guardados exitosamente")}>
                  Guardar cambios
                </button>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ── Footer CTA ── */}
      <section className="profile-cta">
        <div className="profile-cta-inner">
          <p className="profile-cta-text">¿Qué jugaste últimamente?</p>
          <Link to="/search" className="btn-ghost">
            Buscar juego →
          </Link>
        </div>
      </section>
    </main>
  );
}
