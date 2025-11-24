import React from 'react';
import { Calendar, Users, FileText, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const DoctorDashboard = () => {
  const stats = [
    { label: 'Today\'s Appointments', value: '12', icon: Calendar, color: 'blue' },
    { label: 'Total Patients', value: '248', icon: Users, color: 'green' },
    { label: 'Pending Reviews', value: '5', icon: FileText, color: 'orange' },
    { label: 'Monthly Revenue', value: '₹45,000', icon: TrendingUp, color: 'purple' }
  ];

  const todayAppointments = [
    { id: 1, patient: 'John Doe', time: '10:00 AM', type: 'Checkup', status: 'Confirmed' },
    { id: 2, patient: 'Jane Smith', time: '11:30 AM', type: 'Follow-up', status: 'Pending' },
    { id: 3, patient: 'Bob Johnson', time: '02:00 PM', type: 'Consultation', status: 'Confirmed' },
    { id: 4, patient: 'Alice Williams', time: '03:30 PM', type: 'Emergency', status: 'Urgent' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Doctor Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-400">Manage your patients and appointments</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} hover className={`bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 text-white`}>
            <stat.icon size={32} className="mb-3" />
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm opacity-90">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Today's Schedule */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Today's Schedule</h3>
          <Badge variant="info">{todayAppointments.length} appointments</Badge>
        </div>
        <div className="space-y-4">
          {todayAppointments.map(apt => (
            <div key={apt.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Users className="text-blue-600" size={28} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 dark:text-white">{apt.patient}</h4>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mt-1">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{apt.time}</span>
                  </div>
                  <span>•</span>
                  <span>{apt.type}</span>
                </div>
              </div>
              <Badge variant={apt.status === 'Confirmed' ? 'success' : apt.status === 'Urgent' ? 'danger' : 'warning'}>
                {apt.status}
              </Badge>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                View Details
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card hover className="text-center cursor-pointer">
          <FileText className="mx-auto text-blue-600 mb-3" size={48} />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Write Prescription</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Create new prescription for patient</p>
        </Card>
        <Card hover className="text-center cursor-pointer">
          <Users className="mx-auto text-green-600 mb-3" size={48} />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">View Patients</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Access patient records and history</p>
        </Card>
        <Card hover className="text-center cursor-pointer">
          <Calendar className="mx-auto text-purple-600 mb-3" size={48} />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Manage Schedule</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Update availability and slots</p>
        </Card>
      </div>
    </div>
  );
};

export default DoctorDashboard;