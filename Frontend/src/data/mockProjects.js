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
    slug: "hollow-knight",
    title: "Hollow Knight",
    tagline: "Metroidvania atmosférico con combate preciso y mundos subterráneos.",
    cover: "https://steamcdn-a.akamaihd.net/steam/apps/367520/library_600x900_2x.jpg",
    status: PROJECT_STATUS.BETA.id,
    tags: ["Metroidvania", "Exploración", "2D", "Souls-like"],
    team: [{ name: "Team Cherry", role: "Desarrollo" }],
    studio: "Team Cherry",
    weeklyVotes: 0,
    followers: 0,
    createdAt: "2017-02-24",
  },
  {
    id: "p2",
    slug: "celeste",
    title: "Celeste",
    tagline: "Plataformas precisas centradas en historia y superación personal.",
    cover: "https://steamcdn-a.akamaihd.net/steam/apps/504230/library_600x900_2x.jpg",
    status: PROJECT_STATUS.ALPHA.id,
    tags: ["Plataformas", "Narrativa", "Dificultad"],
    team: [{ name: "Extremely OK Games", role: "Desarrollo" }],
    studio: "Extremely OK Games",
    weeklyVotes: 0,
    followers: 0,
    createdAt: "2018-01-25",
  },
  {
    id: "p3",
    slug: "stardew-valley",
    title: "Stardew Valley",
    tagline: "RPG de granja con comunidad, minería y ritmo relajado.",
    cover: "https://steamcdn-a.akamaihd.net/steam/apps/413150/library_600x900_2x.jpg",
    status: PROJECT_STATUS.BETA.id,
    tags: ["Simulación", "RPG", "Vida en granja"],
    team: [{ name: "ConcernedApe", role: "Desarrollo" }],
    studio: "ConcernedApe",
    weeklyVotes: 0,
    followers: 0,
    createdAt: "2016-02-26",
  },
  {
    id: "p4",
    slug: "dead-cells",
    title: "Dead Cells",
    tagline: "Roguelite de acción con niveles procedurales y combate fluido.",
    cover: "https://steamcdn-a.akamaihd.net/steam/apps/588650/library_600x900_2x.jpg",
    status: PROJECT_STATUS.READY_FOR_TESTING.id,
    tags: ["Roguelite", "Acción", "Procedural"],
    team: [{ name: "Motion Twin", role: "Desarrollo" }],
    studio: "Motion Twin",
    weeklyVotes: 0,
    followers: 0,
    createdAt: "2018-08-07",
  },
  {
    id: "p5",
    slug: "undertale",
    title: "Undertale",
    tagline: "RPG único con elecciones morales y combates creativos.",
    cover: "https://steamcdn-a.akamaihd.net/steam/apps/391540/library_600x900_2x.jpg",
    status: PROJECT_STATUS.PROTOTYPE.id,
    tags: ["RPG", "Narrativa", "Indie"],
    team: [{ name: "Toby Fox", role: "Desarrollo" }],
    studio: "Toby Fox",
    weeklyVotes: 0,
    followers: 0,
    createdAt: "2015-09-15",
  },
  {
    id: "p6",
    slug: "hades",
    title: "Hades",
    tagline: "Dungeon crawler roguelike con narrativa dinámica y combate ágil.",
    cover: "https://steamcdn-a.akamaihd.net/steam/apps/1145360/library_600x900_2x.jpg",
    status: PROJECT_STATUS.BETA.id,
    tags: ["Roguelike", "Acción", "Narrativa"],
    team: [{ name: "Supergiant Games", role: "Desarrollo" }],
    studio: "Supergiant Games",
    weeklyVotes: 0,
    followers: 0,
    createdAt: "2020-09-17",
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
