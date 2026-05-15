// ────────────────────────────────────────────────────────────
// Datos provisionales mientras el contrato OpenAPI no expone
// los endpoints reales de proyectos, publicaciones y postulaciones.
// ────────────────────────────────────────────────────────────

export const PROJECT_STATUS = {
  CONCEPT: { id: "concept", label: "Concepto", tone: "dim" },
  PROTOTYPE: { id: "prototype", label: "Prototipo", tone: "teal" },
  ALPHA: { id: "alpha", label: "Alpha", tone: "ember" },
  BETA: { id: "beta", label: "Beta", tone: "gold" },
  READY_FOR_TESTING: { id: "ready_for_testing", label: "Ready for testing", tone: "gold-bright" },
  RELEASED: { id: "released", label: "Lanzado", tone: "muted" },
  HIATUS: { id: "hiatus", label: "En pausa", tone: "ash" },
};

export const PUBLICATION_TYPE = {
  DEVLOG: { id: "devlog", label: "Devlog" },
  UPDATE: { id: "update", label: "Actualización" },
  MILESTONE: { id: "milestone", label: "Hito" },
  HELP_REQUEST: { id: "help_request", label: "Solicita ayuda" },
  ANNOUNCEMENT: { id: "announcement", label: "Anuncio" },
};

export const COLLAB_ROLE = {
  PROGRAMMER: "Programador/a",
  ARTIST_2D: "Artista 2D",
  ARTIST_3D: "Modelador/a 3D",
  ANIMATOR: "Animador/a",
  SFX: "Diseñador/a SFX",
  COMPOSER: "Compositor/a",
  WRITER: "Guionista",
  TESTER: "Tester",
};

export const mockProjects = [
  {
    id: "p1",
    slug: "ashen-veil",
    title: "Ashen Veil",
    tagline: "Souls-like 2D pintado a mano en un reino de cenizas.",
    cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
    status: PROJECT_STATUS.ALPHA.id,
    tags: ["Souls-like", "2D", "Pixel art", "Lore-driven"],
    team: [
      { name: "Núria Vela", role: "Dirección & diseño" },
      { name: "Jonas P.", role: "Programación" },
      { name: "Aino K.", role: "Arte 2D" },
    ],
    studio: "Hollow Forge",
    weeklyVotes: 184,
    followers: 1247,
    createdAt: "2025-02-10",
  },
  {
    id: "p2",
    slug: "lumen-circuit",
    title: "Lumen Circuit",
    tagline: "Puzzle de electrónica retro con estética de placa base.",
    cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xkk.jpg",
    status: PROJECT_STATUS.READY_FOR_TESTING.id,
    tags: ["Puzzle", "Retro", "Educativo"],
    team: [
      { name: "Mikel R.", role: "Programación & diseño" },
      { name: "Yara T.", role: "Música chiptune" },
    ],
    studio: "Two Resistors",
    weeklyVotes: 267,
    followers: 892,
    createdAt: "2025-04-02",
  },
  {
    id: "p3",
    slug: "moth-orchestra",
    title: "Moth Orchestra",
    tagline: "Aventura narrativa donde los insectos componen sinfonías.",
    cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vcx.jpg",
    status: PROJECT_STATUS.PROTOTYPE.id,
    tags: ["Narrativa", "Música", "Slow"],
    team: [{ name: "Sofía Q.", role: "Solo dev" }],
    studio: "Sofía Q.",
    weeklyVotes: 92,
    followers: 311,
    createdAt: "2025-05-18",
  },
  {
    id: "p4",
    slug: "crowsworn-fanwork",
    title: "Hexbound",
    tagline: "Metroidvania de magia rúnica con combate vertiginoso.",
    cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co20y1.jpg",
    status: PROJECT_STATUS.BETA.id,
    tags: ["Metroidvania", "Acción", "Combate"],
    team: [
      { name: "T. Karlsson", role: "Dirección" },
      { name: "L. Ren", role: "Programación" },
      { name: "Indra B.", role: "Arte 2D" },
      { name: "F. Costa", role: "Animación" },
    ],
    studio: "Rune & Blade",
    weeklyVotes: 312,
    followers: 2104,
    createdAt: "2024-11-05",
  },
  {
    id: "p5",
    slug: "tideglass",
    title: "Tideglass",
    tagline: "RPG por turnos submarino con sistema de ecosistema vivo.",
    cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1vd5.jpg",
    status: PROJECT_STATUS.ALPHA.id,
    tags: ["RPG", "Turnos", "Sci-fi"],
    team: [
      { name: "Kenji A.", role: "Dirección & guion" },
      { name: "Mara L.", role: "Programación" },
    ],
    studio: "Coral Loop",
    weeklyVotes: 145,
    followers: 678,
    createdAt: "2025-01-20",
  },
  {
    id: "p6",
    slug: "neon-archive",
    title: "Neon Archive",
    tagline: "Detective cyber-noir en una biblioteca digital quemada.",
    cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.jpg",
    status: PROJECT_STATUS.CONCEPT.id,
    tags: ["Aventura", "Detective", "Cyberpunk"],
    team: [
      { name: "Iris D.", role: "Diseño & guion" },
      { name: "Petra Z.", role: "Arte conceptual" },
    ],
    studio: "Subroutine",
    weeklyVotes: 41,
    followers: 167,
    createdAt: "2025-06-01",
  },
];

export const mockPublications = [
  {
    id: "pub1",
    projectId: "p1",
    type: PUBLICATION_TYPE.DEVLOG.id,
    title: "Rediseño del sistema de stamina y parry",
    excerpt:
      "Iteramos el feedback en pantalla para que cada bloqueo se sienta con peso. Añadimos partículas de ceniza al parry perfecto.",
    publishedAt: "2026-05-12",
    author: "Núria Vela",
  },
  {
    id: "pub2",
    projectId: "p2",
    type: PUBLICATION_TYPE.MILESTONE.id,
    title: "Build pública lista para testing externo",
    excerpt: "Hemos cerrado el contenido del primer mundo. Buscamos jugadores para detectar puzzles ambiguos.",
    publishedAt: "2026-05-11",
    author: "Mikel R.",
  },
  {
    id: "pub3",
    projectId: "p4",
    type: PUBLICATION_TYPE.HELP_REQUEST.id,
    title: "Buscamos animador/a 2D para set de jefe final",
    excerpt: "Tenemos sprites y guion de combate. Hace falta animación frame a frame para el jefe del acto 3.",
    publishedAt: "2026-05-10",
    author: "T. Karlsson",
  },
  {
    id: "pub4",
    projectId: "p3",
    type: PUBLICATION_TYPE.DEVLOG.id,
    title: "Cómo escribo música para insectos pequeños",
    excerpt: "Una entrada sobre microtonalidad, sintetizadores de juguete y por qué el silencio importa.",
    publishedAt: "2026-05-09",
    author: "Sofía Q.",
  },
  {
    id: "pub5",
    projectId: "p5",
    type: PUBLICATION_TYPE.UPDATE.id,
    title: "Ecosistema marino: depredadores y rutas migratorias",
    excerpt: "Nuevo módulo de simulación. Cada combate altera la zona durante toda la partida.",
    publishedAt: "2026-05-08",
    author: "Kenji A.",
  },
  {
    id: "pub6",
    projectId: "p1",
    type: PUBLICATION_TYPE.ANNOUNCEMENT.id,
    title: "Tráiler de Ashen Veil para Indie Showcase",
    excerpt: "Presentaremos un fragmento del segundo capítulo el próximo 20 de mayo.",
    publishedAt: "2026-05-06",
    author: "Hollow Forge",
  },
];

export const mockCollabRequests = [
  {
    id: "c1",
    projectId: "p4",
    role: COLLAB_ROLE.ANIMATOR,
    summary: "Animación frame a frame para jefe final, 5–7 estados, payment + créditos.",
    deadline: "2026-06-15",
    applicants: 12,
  },
  {
    id: "c2",
    projectId: "p1",
    role: COLLAB_ROLE.COMPOSER,
    summary: "Pista ambiental para zona de catacumbas, referencia: dark ambient + dulcimer.",
    deadline: "2026-05-30",
    applicants: 7,
  },
  {
    id: "c3",
    projectId: "p5",
    role: COLLAB_ROLE.WRITER,
    summary: "Colaboración en diálogos secundarios de la facción de los abisales.",
    deadline: "2026-06-01",
    applicants: 4,
  },
  {
    id: "c4",
    projectId: "p2",
    role: COLLAB_ROLE.TESTER,
    summary: "Sesión guiada de 45 min sobre la build pública. Necesitamos perfiles no técnicos.",
    deadline: "2026-05-22",
    applicants: 23,
  },
];

export function getProjectById(id) {
  return mockProjects.find((p) => p.id === id || p.slug === id);
}

export function getPublicationsForProject(projectId) {
  return mockPublications
    .filter((p) => p.projectId === projectId)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getCollabRequestsForProject(projectId) {
  return mockCollabRequests.filter((c) => c.projectId === projectId);
}

export function getStatusMeta(statusId) {
  return Object.values(PROJECT_STATUS).find((s) => s.id === statusId) ?? PROJECT_STATUS.CONCEPT;
}

export function getPublicationTypeMeta(typeId) {
  return Object.values(PUBLICATION_TYPE).find((t) => t.id === typeId) ?? PUBLICATION_TYPE.DEVLOG;
}
