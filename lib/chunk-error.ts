const RELOAD_KEY = "chunk-error-reload-at";
const RELOAD_COOLDOWN_MS = 60_000;

/** Falló la descarga de un fichero JS/CSS (corte de red o versión antigua tras un despliegue). */
export function isChunkLoadError(error: Error): boolean {
  return (
    error.name === "ChunkLoadError" ||
    /Loading (CSS )?chunk .+ failed/i.test(error.message)
  );
}

/**
 * Recarga la página como mucho una vez por minuto, para no entrar en bucle si
 * el fichero sigue sin poder descargarse. Sin conexión no recarga.
 */
export function reloadOnceForChunkError(): void {
  if (!navigator.onLine) return;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < RELOAD_COOLDOWN_MS) return;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // Sin sessionStorage no podemos evitar el bucle: queda el botón manual.
    return;
  }
  window.location.reload();
}
