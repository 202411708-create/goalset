import { create } from 'zustand'

export interface Step {
  id: string
  title: string
  action: string
  completed: boolean
}

export interface DayPlan {
  action: string
  timeSlot: 'morning' | 'afternoon' | 'evening' | ''
}

export interface Checklist {
  when: boolean
  where: boolean
  materials: boolean
  obstacles: boolean
}

interface GoalState {
  currentScreen: number
  bigGoal: string
  category: string
  steps: Step[]
  weeklyPlan: DayPlan[]
  checklist: Checklist

  setCurrentScreen: (screen: number) => void
  setBigGoal: (goal: string) => void
  setCategory: (category: string) => void
  addStep: () => void
  updateStep: (id: string, field: 'title' | 'action', value: string) => void
  removeStep: (id: string) => void
  toggleStepComplete: (id: string) => void
  updateDayPlan: (dayIndex: number, field: 'action' | 'timeSlot', value: string) => void
  toggleChecklist: (field: keyof Checklist) => void
  resetAll: () => void
}

const initialWeeklyPlan: DayPlan[] = Array(7).fill(null).map(() => ({
  action: '',
  timeSlot: '' as const
}))

const initialChecklist: Checklist = {
  when: false,
  where: false,
  materials: false,
  obstacles: false
}

export const useGoalStore = create<GoalState>((set) => ({
  currentScreen: 0,
  bigGoal: '',
  category: '',
  steps: [
    { id: '1', title: '', action: '', completed: false },
    { id: '2', title: '', action: '', completed: false },
    { id: '3', title: '', action: '', completed: false },
  ],
  weeklyPlan: initialWeeklyPlan,
  checklist: initialChecklist,

  setCurrentScreen: (screen) => set({ currentScreen: screen }),

  setBigGoal: (goal) => set({ bigGoal: goal }),

  setCategory: (category) => set({ category }),

  addStep: () => set((state) => {
    if (state.steps.length >= 5) return state
    return {
      steps: [...state.steps, {
        id: Date.now().toString(),
        title: '',
        action: '',
        completed: false
      }]
    }
  }),

  updateStep: (id, field, value) => set((state) => ({
    steps: state.steps.map(step =>
      step.id === id ? { ...step, [field]: value } : step
    )
  })),

  removeStep: (id) => set((state) => {
    if (state.steps.length <= 3) return state
    return {
      steps: state.steps.filter(step => step.id !== id)
    }
  }),

  toggleStepComplete: (id) => set((state) => ({
    steps: state.steps.map(step =>
      step.id === id ? { ...step, completed: !step.completed } : step
    )
  })),

  updateDayPlan: (dayIndex, field, value) => set((state) => ({
    weeklyPlan: state.weeklyPlan.map((day, index) =>
      index === dayIndex ? { ...day, [field]: value } : day
    )
  })),

  toggleChecklist: (field) => set((state) => ({
    checklist: {
      ...state.checklist,
      [field]: !state.checklist[field]
    }
  })),

  resetAll: () => set({
    currentScreen: 0,
    bigGoal: '',
    category: '',
    steps: [
      { id: '1', title: '', action: '', completed: false },
      { id: '2', title: '', action: '', completed: false },
      { id: '3', title: '', action: '', completed: false },
    ],
    weeklyPlan: initialWeeklyPlan,
    checklist: initialChecklist
  })
}))
