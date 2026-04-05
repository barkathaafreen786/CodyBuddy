import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { problems } from '@/data/problems';

interface StoreState {
  currentProblemIndex: number;
  codes: Record<string, string>;
  setCode: (problemId: string, code: string) => void;
  nextProblem: () => void;
  prevProblem: () => void;
  setCurrentProblemIndex: (index: number) => void;
  streak: number;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      currentProblemIndex: 0,
      codes: {},
      streak: 1, // Mock streak
      setCode: (problemId, code) =>
        set((state) => ({
          codes: { ...state.codes, [problemId]: code },
        })),
      nextProblem: () =>
        set((state) => ({
          currentProblemIndex: Math.min(state.currentProblemIndex + 1, problems.length - 1),
        })),
      prevProblem: () =>
        set((state) => ({
          currentProblemIndex: Math.max(state.currentProblemIndex - 1, 0),
        })),
      setCurrentProblemIndex: (index) =>
        set({ currentProblemIndex: index }),
    }),
    {
      name: 'aacody-storage',
    }
  )
);
