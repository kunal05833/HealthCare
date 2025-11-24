import React from 'react';
import { Users, Stethoscope, Activity, DollarSign, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import Card from '../../components/common/Card';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: '12,543', change: '+12%', icon: Users, color: 'blue', trend: 'up' },
    { label: 'Active Doctors', value: '248', change: '+5%', icon: Stethoscope, color: 'green', trend: 'up' },
    { label: 'Appointments', value: '3,842', change: '-3%', icon: Activity, color: 'purple', trend: 'down' },
    { label: 'Revenue', value: '₹8.5L', change: '+18%', icon: DollarSign, color: 'orange', trend: 'up' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-400">Platform analytics and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} hover>
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900/20 rounded-xl flex items-center justify-center`}>
                <stat.icon className={`text-${stat.color}-600`} size={24} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Revenue Overview</h3>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
            <TrendingUp size={64} className="text-blue-600 opacity-20" />
            <p className="text-gray-500 absolute">Chart Component Here</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">User Growth</h3>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl">
            <Users size={64} className="text-green-600 opacity-20" />
            <p className="text-gray-500 absolute">Chart Component Here</p>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'New doctor registered', user: 'Dr. Sarah Johnson', time: '5 min ago' },
            { action: 'Payment received', user: 'John Doe', time: '12 min ago' },
            { action: 'New appointment booked', user: 'Jane Smith', time: '1 hour ago' }
          ].map((activity, i) => (
            <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Activity className="text-blue-600" size={20} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{activity.action}</p>
                <p className="text-sm text-gray-500">{activity.user} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;