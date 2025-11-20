import { create } from 'zustand'
import type { Project } from '../types/types'

interface ProjectState {
  selectedProject: Project | null
  setSelectedProject: (project: Project) => void
  clearSelectedProject: () => void
}

export const useProjectStore = create<ProjectState>((set) => ({
  selectedProject: null,
  setSelectedProject: (project) => set({ selectedProject: project }),
  clearSelectedProject: () => set({ selectedProject: null }),
}))
