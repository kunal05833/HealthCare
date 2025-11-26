// services/api.js
import { auth } from './firebase'; // ✅ Initialized Firebase auth

// Helper to get Firebase ID token
const getToken = async () => {
  const user = auth.currentUser;
  if (!user) throw new Error('User not logged in');
  return await user.getIdToken(true);
};

/* ----------------- AUTH SERVICE ----------------- */
export const authService = {
  getProfile: async () => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/auth/profile', {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
    });
    if (!res.ok) throw new Error('Failed to fetch profile');
    return await res.json();
  },

  register: async (data) => {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Registration failed');
    return await res.json();
  },

  updateProfile: async (data) => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/auth/profile', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update profile');
    return await res.json();
  },
};

/* ----------------- AI SERVICE ----------------- */
export const aiService = {
  chat: async (message) => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/ai/chat', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error('AI request failed');
    return await res.json();
  },
};

/* ----------------- APPOINTMENT SERVICE ----------------- */
export const appointmentService = {
  getAppointments: async () => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/appointments', {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
    });
    if (!res.ok) throw new Error('Failed to fetch appointments');
    return await res.json();
  },

  createAppointment: async (data) => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/appointments', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create appointment');
    return await res.json();
  },
};

/* ----------------- DOCTOR SERVICE ----------------- */
export const doctorService = {
  getDoctors: async () => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/doctors', {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
    });
    if (!res.ok) throw new Error('Failed to fetch doctors');
    return await res.json();
  },
};

/* ----------------- MEDICINE SERVICE ----------------- */
export const medicineService = {
  getMedicines: async () => {
    const token = await getToken();
    const res = await fetch('http://localhost:5000/api/medicines', {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
    });
    if (!res.ok) throw new Error('Failed to fetch medicines');
    return await res.json();
  },
};
