function readStoredJson(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function getLoggedInAdmin() {
  if (!localStorage.getItem('token')) return null
  return readStoredJson('admin')
}

export function getLoggedInUser() {
  if (!localStorage.getItem('userToken')) return null
  return readStoredJson('user')
}
