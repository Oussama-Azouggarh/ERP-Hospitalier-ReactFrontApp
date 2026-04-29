// ============================================================
// AXIOS INSTANCE — Configuration centralisée
// Tous les appels API passent par cette instance
// ============================================================

import axios from 'axios'
import toast from 'react-hot-toast'
import { API_BASE_URL } from '../constants'

/** Instance Axios centralisée pointant vers l'API Gateway */
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// ── Intercepteur de requêtes ──
axiosInstance.interceptors.request.use(
  (config) => {
    // Ajout du token JWT si présent (pour future authentification)
    const token = localStorage.getItem('erp_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── Intercepteur de réponses ──
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Une erreur est survenue. Veuillez réessayer.'

    // Gestion des codes d'erreur HTTP
    switch (error.response?.status) {
      case 401:
        toast.error('Session expirée. Veuillez vous reconnecter.')
        localStorage.removeItem('erp_token')
        break
      case 403:
        toast.error('Accès refusé.')
        break
      case 404:
        toast.error('Ressource introuvable.')
        break
      case 500:
        toast.error('Erreur serveur. Contactez l\'administrateur.')
        break
      default:
        // Ne pas afficher de toast pour les erreurs réseau (gérées par les hooks)
        break
    }

    return Promise.reject({ message, status: error.response?.status, original: error })
  }
)

export default axiosInstance
