import React, { useState } from 'react';
import { Users, Stethoscope, Pill, Activity, Plus, Edit, Trash2 } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const Management = () => {
  const [activeTab, setActiveTab] = useState('doctors');

  const tabs = [
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'chemists', label: 'Chemists', icon: Pill },
    { id: 'labs', label: 'Labs', icon: Activity }
  ];

  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', status: 'Active', patients: 145 },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurologist', status: 'Active', patients: 98 },
    { id: 3, name: 'Dr. Emily Davis', specialty: 'Pediatrician', status: 'Inactive', patients: 203 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage platform resources</p>
        </div>
        <Button icon={Plus}>Add New</Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <tab.icon size={20} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'doctors' && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Doctor</th>
                  <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Specialty</th>
                  <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Patients</th>
                  <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Status</th>
                  <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(doctor => (
                  <tr key={doctor.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="p-4 font-medium text-gray-900 dark:text-white">{doctor.name}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400">{doctor.specialty}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400">{doctor.patients}</td>
                    <td className="p-4">
                      <Badge variant={doctor.status === 'Active' ? 'success' : 'danger'}>
                        {doctor.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" icon={Edit}>Edit</Button>
                        <Button size="sm" variant="danger" icon={Trash2}>Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Management;