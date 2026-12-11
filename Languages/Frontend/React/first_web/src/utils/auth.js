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

export function setLoggedInUser(user) {
  if (!user) return
  localStorage.setItem(
    'user',
    JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      status: user.status,
    })
  )
}

export function logoutAdmin() {
  localStorage.removeItem('token')
  localStorage.removeItem('admin')
}

export function logoutUser() {
  localStorage.removeItem('userToken')
  localStorage.removeItem('user')
}
