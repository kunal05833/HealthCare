import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // UI State
  isDark: localStorage.getItem('theme') === 'dark',
  sidebarOpen: true,
  currentPage: 'dashboard',

  // Toggle dark mode
  toggleDark: () => set((state) => {
    const newIsDark = !state.isDark;
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    return { isDark: newIsDark };
  }),

  // Toggle sidebar
  toggleSidebar: () => set((state) => ({ 
    sidebarOpen: !state.sidebarOpen 
  })),

  // Set current page
  setCurrentPage: (page) => set({ currentPage: page }),

  // Modal states
  showSymptomChecker: false,
  showChatbot: false,
  showBookingModal: false,

  setShowSymptomChecker: (show) => set({ showSymptomChecker: show }),
  setShowChatbot: (show) => set({ showChatbot: show }),
  setShowBookingModal: (show) => set({ showBookingModal: show })
}));