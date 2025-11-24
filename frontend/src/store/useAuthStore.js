import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../services/firebase';
import { authService } from '../services/api';
import toast from 'react-hot-toast';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      userProfile: null,
      loading: true,
      error: null,

      // Initialize auth listener
      initialize: () => {
        onAuthStateChanged(auth, async (user) => {
          if (user) {
            try {
              const profile = await authService.getProfile();
              set({ 
                user, 
                userProfile: profile.user, 
                loading: false 
              });
            } catch (error) {
              console.error('Failed to fetch profile:', error);
              set({ user, loading: false });
            }
          } else {
            set({ user: null, userProfile: null, loading: false });
          }
        });
      },

      // Login
      login: async (email, password) => {
        try {
          set({ loading: true, error: null });
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          const profile = await authService.getProfile();
          
          set({ 
            user: userCredential.user, 
            userProfile: profile.user,
            loading: false 
          });
          
          toast.success('Login successful!');
          return true;
        } catch (error) {
          set({ error: error.message, loading: false });
          toast.error(error.message);
          return false;
        }
      },

      // Register
      register: async (email, password, name, role = 'patient') => {
        try {
          set({ loading: true, error: null });
          
          // Create user in Firebase Auth
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          
          // Register in backend
          await authService.register({
            email,
            password,
            name,
            role
          });

          const profile = await authService.getProfile();
          
          set({ 
            user: userCredential.user,
            userProfile: profile.user,
            loading: false 
          });
          
          toast.success('Registration successful!');
          return true;
        } catch (error) {
          set({ error: error.message, loading: false });
          toast.error(error.message);
          return false;
        }
      },

      // Logout
      logout: async () => {
        try {
          await signOut(auth);
          set({ user: null, userProfile: null });
          toast.success('Logged out successfully');
        } catch (error) {
          toast.error('Logout failed');
        }
      },

      // Update Profile
      updateProfile: async (data) => {
        try {
          await authService.updateProfile(data);
          const profile = await authService.getProfile();
          set({ userProfile: profile.user });
          toast.success('Profile updated successfully');
          return true;
        } catch (error) {
          toast.error('Failed to update profile');
          return false;
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        userProfile: state.userProfile 
      })
    }
  )
);