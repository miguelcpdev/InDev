// Mapeos alineados con los enums reales del backend (OpenAPI InDev API).

export const PROJECT_STATUS = {
  NEW: { id: "NEW", label: "Nuevo", tone: "teal" },
  STARTING: { id: "STARTING", label: "Arrancando", tone: "ember" },
  LATE: { id: "LATE", label: "Retrasado", tone: "ash" },
  UPDATING: { id: "UPDATING", label: "Actualizando", tone: "gold" },
  TESTING: { id: "TESTING", label: "En testing", tone: "gold-bright" },
};

export const PROJECT_STATUS_LIST = Object.values(PROJECT_STATUS);

export const POST_TYPE = {
  SEARCHING_TALENT: {
    id: "SEARCHING_TALENT",
    label: "Busca talento",
    tone: "ember",
  },
  SEARCHING_TESTERS: {
    id: "SEARCHING_TESTERS",
    label: "Busca testers",
    tone: "teal",
  },
  SEARCHING_ARTIST: {
    id: "SEARCHING_ARTIST",
    label: "Busca artista",
    tone: "gold-bright",
  },
  RELEASE: { id: "RELEASE", label: "Lanzamiento", tone: "gold" },
  NEWS: { id: "NEWS", label: "Novedad", tone: "muted" },
};

export const POST_TYPE_LIST = Object.values(POST_TYPE);

// Tipos de publicación que representan una "llamada abierta" de colaboración.
export const SEARCHING_POST_TYPES = [
  "SEARCHING_TALENT",
  "SEARCHING_TESTERS",
  "SEARCHING_ARTIST",
];

export const PROFILE_TAGS = [
  "PROJECT_LEADER",
  "JUNIOR_DEVELOPER",
  "SENIOR_DEVELOPER",
  "CONCEPT_ARTIST",
  "LEAD_ARTIST",
  "GAME_DESIGNER",
];

export const PROFILE_TAG_LABEL = {
  PROJECT_LEADER: "Líder de proyecto",
  JUNIOR_DEVELOPER: "Dev Junior",
  SENIOR_DEVELOPER: "Dev Senior",
  CONCEPT_ARTIST: "Concept Artist",
  LEAD_ARTIST: "Lead Artist",
  GAME_DESIGNER: "Game Designer",
};

export const USER_TYPE_LABEL = {
  USER: "Jugador / seguidor",
  DEVELOPER: "Desarrollador/a indie",
  ARTIST: "Artista / músico / tester",
  OTHER: "Otro",
};

// Estado de las solicitudes de unión a un proyecto (JoinResponse.status).
export const REQUEST_STATUS = {
  PENDING: { id: "PENDING", label: "Pendiente", tone: "gold" },
  ACCEPTED: { id: "ACCEPTED", label: "Aceptada", tone: "teal" },
  REJECTED: { id: "REJECTED", label: "Rechazada", tone: "ash" },
};

export function getStatusMeta(statusId) {
  return PROJECT_STATUS[statusId] ?? PROJECT_STATUS.NEW;
}

export function getRequestStatusMeta(statusId) {
  return REQUEST_STATUS[statusId] ?? REQUEST_STATUS.PENDING;
}

export function getPostTypeMeta(typeId) {
  return POST_TYPE[typeId] ?? POST_TYPE.NEWS;
}
