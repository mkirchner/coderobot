import { levelFingerprint, ruleVersion, type Level, type Program } from '../core'
import type { Preferences } from '../menus'
import type { AvatarName } from '../menus/Avatar'

export function levelKey(level: Level) {
  return JSON.stringify([ruleVersion(level), level.id, levelFingerprint(level)])
}

export interface Profile {
  id: string
  name: string
  avatar: AvatarName
  settings: { prefs: Preferences; selectedId: string; rotated: boolean }
  drafts: Record<string, Program>
  solved: Record<string, boolean>
}

export interface Profiles {
  activeId: string
  profiles: Profile[]
}

export function newProfile(name: string, avatar: AvatarName = 'Roboter'): Profile {
  return {
    id: crypto.getRandomValues(new Uint32Array(4)).join('-'),
    name, avatar,
    settings: { prefs: { world: 'forest', skin: 'silver', speed: 2, sound: true }, selectedId: '', rotated: false },
    drafts: {},
    solved: {},
  }
}

function initialProfiles(): Profiles {
  const robo = newProfile('Robo')
  return { activeId: robo.id, profiles: [robo] }
}

let db: IDBDatabase | undefined

function upgrade(database: IDBDatabase, tx: IDBTransaction, version: number) {
  const store = database.createObjectStore('profiles')
  const initial = initialProfiles()
  if (!version) {
    store.add(initial, 'local')
    return
  }

  // Read every v1 key (including old level versions) before removing the old
  // stores. The upgrade transaction rolls everything back if any step fails.
  const legacy = ['settings', 'drafts', 'solved'] as const
  let pending = legacy.length
  for (const name of legacy) {
    const cursor = tx.objectStore(name).openCursor()
    cursor.onsuccess = () => {
      const row = cursor.result
      if (row) {
        Object.assign(initial.profiles[0][name], { [String(row.key)]: row.value })
        row.continue()
      } else if (--pending === 0) {
        store.add(initial, 'local')
        for (const old of legacy) database.deleteObjectStore(old)
      }
    }
  }
}

export function loadProfiles(): Promise<Profiles> {
  return new Promise(resolve => {
    let failed = false
    const fallback = () => { failed = true; resolve(initialProfiles()) }
    try {
      const open = indexedDB.open('roboter-auf-kurs', 2)
      open.onupgradeneeded = event => upgrade(open.result, open.transaction!, event.oldVersion)
      open.onblocked = open.onerror = fallback
      open.onsuccess = () => {
        const database = open.result
        if (failed) return database.close()
        database.onversionchange = () => database.close()
        const tx = database.transaction('profiles')
        const request = tx.objectStore('profiles').get('local')
        tx.oncomplete = () => {
          db = database
          resolve(request.result ?? initialProfiles())
        }
        tx.onabort = () => { database.close(); fallback() }
      }
    } catch { fallback() }
  })
}

export type Change = (state: Profiles) => Profiles

// Replay the same change against the latest committed data. A delayed edit
// stays tied to its original profile even if another tab switches or deletes it.
export function saveProfiles(change: Change) {
  return new Promise<void>((resolve, reject) => {
    if (!db) return reject(new Error('Lokaler Speicher ist gesperrt.'))
    const tx = db.transaction('profiles', 'readwrite')
    const store = tx.objectStore('profiles')
    const request = store.get('local')
    request.onsuccess = () => store.put(change(request.result), 'local')
    tx.oncomplete = () => resolve()
    tx.onabort = () => reject(tx.error)
  })
}
