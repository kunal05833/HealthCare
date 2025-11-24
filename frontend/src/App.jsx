import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AlertCircle } from 'lucide-react';

// Layout
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import LoadingSpinner from './components/common/LoadingSpinner';
import Modal from './components/common/Modal';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Patient Pages
import Dashboard from './pages/patient/Dashboard';
import Doctors from './pages/patient/Doctors';
import Appointments from './pages/patient/Appointments';
import Medicines from './pages/patient/Medicines';
import LabTests from './pages/patient/LabTests';
import BloodBank from './pages/patient/BloodBank';
import Records from './pages/patient/Records';
import Profile from './pages/patient/Profile';

// AI Components
import SymptomChecker from './components/ai/SymptomChecker';
import AIChatbot from './components/ai/AIChatbot';

// Stores
import { useAuthStore } from './store/useAuthStore';
import { useAppStore } from './store/useAppStore';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuthStore();

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const { initialize, loading: authLoading } = useAuthStore();
  const { 
    showSymptomChecker, 
    setShowSymptomChecker, 
    showChatbot, 
    setShowChatbot 
  } = useAppStore();
  const [chatMessages, setChatMessages] = useState([]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (authLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="doctors" element={<Doctors />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="medicines" element={<Medicines />} />
              <Route path="lab-tests" element={<LabTests />} />
              <Route path="blood-bank" element={<BloodBank />} />
              <Route path="records" element={<Records />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* 404 Route */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                  <div className="text-center">
                    <AlertCircle className="mx-auto text-red-500 mb-4" size={64} />
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                      404 - Page Not Found
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      The page you're looking for doesn't exist.
                    </p>
                    <a
                      href="/dashboard"
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors inline-block"
                    >
                      Go to Dashboard
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>

          {/* Global Modals */}
          <Modal
            isOpen={showSymptomChecker}
            onClose={() => setShowSymptomChecker(false)}
            title="AI Symptom Checker"
            size="lg"
          >
            <SymptomChecker />
          </Modal>

          <Modal
            isOpen={showChatbot}
            onClose={() => setShowChatbot(false)}
            title="AI Health Assistant"
            size="lg"
          >
            <AIChatbot messages={chatMessages} setMessages={setChatMessages} />
          </Modal>

          {/* Emergency SOS Button */}
          <button
            onClick={() => alert('🚨 Emergency SOS activated! Contacting nearest hospital...')}
            className="fixed bottom-6 right-6 w-16 h-16 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-2xl flex items-center justify-center z-50 transition-all hover:scale-110"
            title="Emergency SOS"
          >
            <AlertCircle size={32} />
          </button>

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#333',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
export default App;