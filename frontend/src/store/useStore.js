import { create } from 'zustand'

const useStore = create((set) => ({
  // Auth
  isAuthenticated: false,
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),

  // Score result (persisted across ScoreApplicant → ScoreResult)
  scoreResult: null,
  setScoreResult: (result) => set({ scoreResult: result }),
  clearScoreResult: () => set({ scoreResult: null }),

  // Dashboard stats (cached)
  dashboardStats: null,
  setDashboardStats: (stats) => set({ dashboardStats: stats }),

  // Applicants list
  applicants: [],
  setApplicants: (list) => set({ applicants: list }),
}))

export default useStore
