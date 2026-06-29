import axios from 'axios'

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

export const scoreApplicant = (data) => api.post('/score', data)
export const listApplicants = (skip = 0, limit = 50) =>
  api.get('/applicants', { params: { skip, limit } })
export const getApplicant = (id) => api.get(`/applicants/${id}`)
export const getDashboardStats = () => api.get('/dashboard/stats')

export default api
