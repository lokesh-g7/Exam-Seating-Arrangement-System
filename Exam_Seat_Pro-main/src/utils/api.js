/**
 * api.js — Central API base URL resolver
 *
 * In development: Vite proxy intercepts /api/* → http://localhost:8080
 * In production (Vercel): uses VITE_API_URL env variable pointing to Render backend
 *
 * Usage:  import { apiUrl } from '../utils/api'
 *         fetch(apiUrl('/api/auth/login'), { ... })
 */

const BASE = import.meta.env.VITE_API_URL || ''

/**
 * Returns the full URL for a given API path.
 * @param {string} path - e.g. '/api/auth/login'
 */
export function apiUrl(path) {
  return `${BASE}${path}`
}