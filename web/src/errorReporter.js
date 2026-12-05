// The API that used to receive client error reports was shut down on
// Dec 3, 2026. Errors now go to the console only; nothing leaves the page.
export function reportError(message, stack) {
  console.error('[perch]', message, stack || '')
}

export function installGlobalErrorReporting() {
  window.addEventListener('error', (event) => reportError(event.message, event.error?.stack))
  window.addEventListener('unhandledrejection', (event) => reportError(event.reason?.message || String(event.reason), event.reason?.stack))
}
