import type { Level } from '../core'
import { pendingReport, type Options, type Report } from './verify'

export { verify, fingerprint, type Options, type Report } from './verify'
export { reachability } from './search'

/** Pro Auftrag ein eigener Worker. Abbruch beendet auch eine laufende synchrone Suche. */
export function verifyAsync(level: Level, options: Options & { signal?: AbortSignal } = {}): Promise<Report> {
  const { signal, onProgress, ...request } = options
  const pending = pendingReport(level, request.maxNodes)
  if (signal?.aborted) return Promise.resolve(pending)
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    function dispose() {
      signal?.removeEventListener('abort', abort)
      worker.terminate()
    }
    function abort() {
      dispose()
      resolve(pending)
    }
    signal?.addEventListener('abort', abort)
    worker.onmessage = ({ data }: MessageEvent<{ nodes: number } | { report: Report }>) => {
      if ('nodes' in data) {
        pending.nodes = data.nodes
        onProgress?.(data.nodes)
      } else {
        dispose()
        resolve(data.report)
      }
    }
    worker.onerror = event => {
      dispose()
      reject(new Error(event.message || 'Die Prüfung konnte nicht gestartet werden.'))
    }
    worker.postMessage({ level, options: request })
  })
}
