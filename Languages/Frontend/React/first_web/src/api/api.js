import axios from 'axios'

export const API_BASE_URL = 'http://localhost:3000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

/**
 * Fetch a JSON Server endpoint, log the real response or error to the console,
 * and return an array of records.
 */
async function fetchEndpoint(endpoint, { silent = false } = {}) {
  try {
    const response = await apiClient.get(endpoint)
    if (!silent) {
      console.log(`API Response (${endpoint}):`, response.data)
    }
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    const status = error.response?.status ? `HTTP ${error.response.status}` : 'Network Error'
    console.error(`API Error (${endpoint}) [${status}]:`, error.message, error)
    throw error
  }
}

export function getAdmins(options) {
  return fetchEndpoint('/admin', options)
}

export function getUsers(options) {
  return fetchEndpoint('/users', options)
}

export async function getUserById(id) {
  const response = await apiClient.get(`/users/${id}`)
  console.log(`API Response (GET /users/${id}):`, response.data)
  return response.data
}

export async function registerUser(payload) {
  const response = await apiClient.post('/users', payload)
  console.log('API Response (POST /users):', response.data)
  return response.data
}

export async function updateUser(id, payload) {
  const response = await apiClient.patch(`/users/${id}`, payload)
  console.log(`API Response (PATCH /users/${id}):`, response.data)
  return response.data
}

export function getServices(options) {
  return fetchEndpoint('/services', options)
}

export async function addService(payload) {
  const response = await apiClient.post('/services', payload)
  console.log('API Response (POST /services):', response.data)
  return response.data
}

export async function updateService(id, payload) {
  const response = await apiClient.put(`/services/${id}`, payload)
  console.log(`API Response (PUT /services/${id}):`, response.data)
  return response.data
}

export async function deleteService(id) {
  const response = await apiClient.delete(`/services/${id}`)
  console.log(`API Response (DELETE /services/${id}):`, response.data)
  return response.data
}

/**
 * Fetch all db.json endpoints (/admin, /users, /services) and log each
 * response or failure in the browser console.
 */
export async function fetchAllApiData() {
  const results = await Promise.allSettled([
    getAdmins(),
    getUsers(),
    getServices(),
  ])

  return {
    admin: results[0].status === 'fulfilled' ? results[0].value : [],
    users: results[1].status === 'fulfilled' ? results[1].value : [],
    services: results[2].status === 'fulfilled' ? results[2].value : [],
  }
}
