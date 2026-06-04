// Utilidades mínimas para inspeccionar el accessToken (JWT) en el cliente.
// No valida la firma: solo lee el payload para decidir si conviene refrescar.

// Decodifica el payload de un JWT (base64url) sin dependencias.
export function decodeToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

// True si el token falta, es ilegible o caduca dentro del margen (segundos).
export function isTokenExpired(token, marginSeconds = 30) {
  const payload = decodeToken(token);
  if (!payload || typeof payload.exp !== "number") return true;
  const nowSeconds = Date.now() / 1000;
  return payload.exp <= nowSeconds + marginSeconds;
}
