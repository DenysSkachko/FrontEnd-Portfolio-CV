import { create } from 'zustand'

type PaginationState<T> = {
  data: T[]
  currentPage: number
  itemsPerPage: number

  setData: (data: T[]) => void
  nextPage: () => void
  prevPage: () => void
  setPage: (page: number) => void

  getPageData: () => T[]
  totalPages: () => number
  reset: () => void
}

export const usePaginationStore = create<PaginationState<any>>((set, get) => ({
  data: [],
  currentPage: 1,
  itemsPerPage: 9,

  setData: (data) => set({ data, currentPage: 1 }),

  nextPage: () => {
    const { currentPage, totalPages } = get()
    if (currentPage < totalPages()) set({ currentPage: currentPage + 1 })
  },

  prevPage: () => {
    const { currentPage } = get()
    if (currentPage > 1) set({ currentPage: currentPage - 1 })
  },

  setPage: (page) => {
    const { totalPages } = get()
    if (page >= 1 && page <= totalPages()) set({ currentPage: page })
  },

  getPageData: () => {
    const { data, currentPage, itemsPerPage } = get()
    const start = (currentPage - 1) * itemsPerPage
    const end = start + itemsPerPage
    return data.slice(start, end)
  },

  totalPages: () => {
    const { data, itemsPerPage } = get()
    return Math.max(1, Math.ceil(data.length / itemsPerPage))
  },

  reset: () => set({ currentPage: 1, data: [] }),
}))
