import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAppStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: true,
      user: {
        name: 'Miembro VIP',
        email: 'miembro@clubdelsecreto.com',
        startDate: new Date().toISOString(),
      },
      completedDays: { 1: true },
      favorites: [],

      login: (email, password) => {
        const name = email ? email.split('@')[0] : 'Miembro';
        set({
          isAuthenticated: true,
          user: {
            name: name.charAt(0).toUpperCase() + name.slice(1),
            email: email || 'miembro@clubdelsecreto.com',
            startDate: get().user?.startDate || new Date().toISOString(),
          },
        });
        return { success: true };
      },

      logout: () => {
        set({ isAuthenticated: false });
      },

      toggleDayCompleted: (dayNumber) => {
        const current = get().completedDays;
        const next = { ...current };
        if (next[dayNumber]) {
          delete next[dayNumber];
        } else {
          next[dayNumber] = true;
        }
        set({ completedDays: next });
      },

      isDayCompleted: (dayNumber) => {
        return !!get().completedDays[dayNumber];
      },

      getCompletedCount: () => {
        return Object.keys(get().completedDays).length;
      },
    }),
    {
      name: 'clube-do-segredo-store-v2',
    }
  )
);
