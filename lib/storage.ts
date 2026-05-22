export const STORAGE_KEY = 'soulsync_waitlist_v1'

export type Entry = {
  email: string
  username?: string
  emotion: string
  createdAt: string
}

export function loadEntries(): Entry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Entry[]
  } catch (e) {
    return []
  }
}

export function addEntry(e: Entry) {
  const arr = loadEntries()
  arr.unshift(e)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))
}
