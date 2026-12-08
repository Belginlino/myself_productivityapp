import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface GoalItem {
  id: string;
  title: string;
  targetDate?: string;
  milestones: Milestone[];
  createdAt: string;
}

interface GoalState {
  goals: GoalItem[];
  addGoal: (title: string, targetDate?: string) => void;
  deleteGoal: (id: string) => void;
  addMilestone: (goalId: string, title: string) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;
}

export const useGoalStore = create<GoalState>()(
  persist(
    (set) => ({
      goals: [],
      addGoal: (title, targetDate) =>
        set((state) => ({
          goals: [
            {
              id: 'goal-' + Date.now(),
              title: title.trim(),
              targetDate,
              milestones: [],
              createdAt: new Date().toISOString(),
            },
            ...state.goals,
          ],
        })),
      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),
      addMilestone: (goalId, title) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  milestones: [
                    ...g.milestones,
                    { id: 'ms-' + Date.now(), title: title.trim(), completed: false },
                  ],
                }
              : g
          ),
        })),
      toggleMilestone: (goalId, milestoneId) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  milestones: g.milestones.map((m) =>
                    m.id === milestoneId ? { ...m, completed: !m.completed } : m
                  ),
                }
              : g
          ),
        })),
    }),
    { name: 'tempo-goals-storage' }
  )
);
