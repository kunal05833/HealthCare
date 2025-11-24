import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, Calendar, MessageSquare, FileText, Pill, Activity, 
  Droplet, User, Stethoscope, Users, BarChart3, DollarSign,
  LogOut, Shield
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

const Sidebar = () => {
  const { sidebarOpen, currentPage, setCurrentPage } = useAppStore();
  const { userProfile, logout } = useAuthStore();
  const navigate = useNavigate();

  const patientNav = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', path: '/dashboard' },
    { id: 'doctors', icon: Stethoscope, label: 'Find Doctors', path: '/doctors' },
    { id: 'appointments', icon: Calendar, label: 'Appointments', path: '/appointments' },
    { id: 'medicines', icon: Pill, label: 'Medicines', path: '/medicines' },
    { id: 'labs', icon: Activity, label: 'Lab Tests', path: '/lab-tests' },
    { id: 'blood', icon: Droplet, label: 'Blood Bank', path: '/blood-bank' },
    { id: 'records', icon: FileText, label: 'Records', path: '/records' },
    { id: 'profile', icon: User, label: 'Profile', path: '/profile' }
  ];

  const doctorNav = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', path: '/doctor/dashboard' },
    { id: 'appointments', icon: Calendar, label: 'Appointments', path: '/doctor/appointments' },
    { id: 'patients', icon: Users, label: 'Patients', path: '/doctor/patients' },
    { id: 'prescriptions', icon: FileText, label: 'Prescriptions', path: '/doctor/prescriptions' }
  ];

  const adminNav = [
    { id: 'dashboard', icon: BarChart3, label: 'Analytics', path: '/admin/dashboard' },
    { id: 'doctors', icon: Stethoscope, label: 'Doctors', path: '/admin/doctors' },
    { id: 'patients', icon: Users, label: 'Patients', path: '/admin/patients' },
    { id: 'payments', icon: DollarSign, label: 'Payments', path: '/admin/payments' }
  ];

  const navItems = 
    userProfile?.role === 'doctor' ? doctorNav :
    userProfile?.role === 'admin' ? adminNav :
    patientNav;

  const handleNavigation = (item) => {
    setCurrentPage(item.id);
    navigate(item.path);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 280 : 80 }}
      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-r border-gray-200 dark:border-gray-700 h-[calc(100vh-73px)] sticky top-[73px] overflow-hidden flex flex-col"
    >
      {/* Navigation */}
      <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
        {navItems.map(item => (
          <motion.button
            key={item.id}
            onClick={() => handleNavigation(item)}
            whileHover={{ x: 4 }}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
              ${currentPage === item.id 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }
            `}
          >
            <item.icon size={20} />
            {sidebarOpen && <span className="font-medium">{item.label}</span>}
          </motion.button>
        ))}

        {/* Logout */}
        <motion.button
          onClick={handleLogout}
          whileHover={{ x: 4 }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <LogOut size={20} />
          {sidebarOpen && <span className="font-medium">Logout</span>}
        </motion.button>
      </nav>

      {/* Premium Card */}
      {sidebarOpen && (
        <div className="p-4">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-4">
            <Shield size={32} className="mb-2" />
            <h3 className="font-bold mb-1">Premium Plan</h3>
            <p className="text-sm opacity-90 mb-3">Upgrade for unlimited access</p>
            <Button variant="secondary" size="sm" fullWidth>
              Upgrade Now
            </Button>
          </div>
        </div>
      )}
    </motion.aside>
  );
};

export default Sidebar;