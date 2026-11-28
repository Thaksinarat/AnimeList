import { defineBoot } from '#q-app'
import axios from 'axios'
import { useAuthStore } from '@/stores/authStore'

const api = axios.create({
  baseURL: import.meta.env.QCLI_API_URL || 'https://6b06dc4f57fa1297bb564ffe.mockapi.io/',
})

api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()

    // content type
    config.headers['Content-Type'] = 'application/json; charset=UTF-8'

    if (authStore.validateSession()) {
      config.headers['Authorization'] = `Bearer ${authStore.accessToken}`
    }

    return config
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const authStore = useAuthStore()
    if (error.response?.status === 401) {
      authStore.logOut()
      window.location.assign('/log-in')
    }
    return Promise.reject(error)
  },
)

export default defineBoot(({ app }) => {
  app.config.globalProperties.$axios = axios

  app.config.globalProperties.$api = api
})

export { axios, api }
