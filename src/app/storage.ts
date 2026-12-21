import { levelFingerprint, RULE_VERSION, type Level, type Program } from '../core'
import type { Preferences } from '../menus'

export function levelKey(level: Level) {
  return JSON.stringify([RULE_VERSION, level.id, levelFingerprint(level)])
}

export interface Profile {
  settings: { prefs: Preferences; selectedId: string; rotated: boolean }
  drafts: Record<string, Program>
  solved: Record<string, boolean>
}

type Store = keyof Profile
const stores: Store[] = ['settings', 'drafts', 'solved']
let db: IDBDatabase | undefined

export function loadProfile(): Promise<Profile> {
  const profile: Profile = {
    settings: { prefs: { world: 'forest', skin: 'silver', speed: 2, sound: true }, selectedId: '', rotated: false },
    drafts: {},
    solved: {},
  }
  return new Promise((resolve) => {
    const fallback = () => resolve(profile)
    try {
      const open = indexedDB.open('roboter-auf-kurs', 1)
      open.onupgradeneeded = () => {
        for (const store of stores) open.result.createObjectStore(store)
      }
      open.onblocked = open.onerror = fallback
      open.onsuccess = () => {
        db = open.result
        db.onversionchange = () => db?.close()
        const tx = db.transaction(stores)
        for (const name of stores) {
          const cursor = tx.objectStore(name).openCursor()
          cursor.onsuccess = () => {
            const row = cursor.result
            if (row) {
              Object.assign(profile[name], { [String(row.key)]: row.value })
              row.continue()
            }
          }
        }
        tx.oncomplete = tx.onabort = fallback
      }
    } catch { fallback() }
  })
}

export function saveEntry<S extends Store>(name: S, key: keyof Profile[S] & string, value: Profile[S][typeof key]) {
  return new Promise<void>((resolve, reject) => {
    if (!db) return reject(new Error('Lokaler Speicher ist gesperrt.'))
    const tx = db.transaction(name, 'readwrite')
    tx.objectStore(name).put(value, key)
    tx.oncomplete = () => resolve()
    tx.onabort = () => reject(tx.error)
  })
}
