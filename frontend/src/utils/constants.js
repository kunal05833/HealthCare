import { 
  Home, Calendar, Stethoscope, Pill, Activity, 
  Droplet, FileText, User 
} from 'lucide-react';

export const patientNavigation = [
  { id: 'dashboard', icon: Home, label: 'Dashboard', path: '/dashboard' },
  { id: 'doctors', icon: Stethoscope, label: 'Find Doctors', path: '/doctors' },
  { id: 'appointments', icon: Calendar, label: 'Appointments', path: '/appointments' },
  { id: 'medicines', icon: Pill, label: 'Medicines', path: '/medicines' },
  { id: 'labs', icon: Activity, label: 'Lab Tests', path: '/lab-tests' },
  { id: 'blood', icon: Droplet, label: 'Blood Bank', path: '/blood-bank' },
  { id: 'records', icon: FileText, label: 'Records', path: '/records' },
  { id: 'profile', icon: User, label: 'Profile', path: '/profile' }
];