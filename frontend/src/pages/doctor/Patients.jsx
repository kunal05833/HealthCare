import React, { useState } from 'react';
import { Search, Eye, FileText, Phone, Mail } from 'lucide-react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const Patients = () => {
  const [search, setSearch] = useState('');

  const patients = [
    { id: 1, name: 'John Doe', age: 45, gender: 'Male', lastVisit: '2025-01-10', condition: 'Hypertension', phone: '+91 98765 43210' },
    { id: 2, name: 'Jane Smith', age: 32, gender: 'Female', lastVisit: '2025-01-12', condition: 'Diabetes', phone: '+91 98765 43211' },
    { id: 3, name: 'Bob Johnson', age: 58, gender: 'Male', lastVisit: '2025-01-14', condition: 'Arthritis', phone: '+91 98765 43212' },
    { id: 4, name: 'Alice Williams', age: 28, gender: 'Female', lastVisit: '2025-01-15', condition: 'Migraine', phone: '+91 98765 43213' }
  ];

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.condition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Patients</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage and view patient records</p>
        </div>
        <Button icon={FileText}>Generate Report</Button>
      </div>

      {/* Search */}
      <Input
        icon={Search}
        placeholder="Search patients by name or condition..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Patients Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Patient</th>
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Age/Gender</th>
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Condition</th>
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Last Visit</th>
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Contact</th>
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(patient => (
                <tr key={patient.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        {patient.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{patient.name}</p>
                        <p className="text-sm text-gray-500">ID: #{patient.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600 dark:text-gray-400">{patient.age} / {patient.gender}</td>
                  <td className="p-4">
                    <Badge variant="info">{patient.condition}</Badge>
                  </td>
                  <td className="p-4 text-gray-600 dark:text-gray-400">{patient.lastVisit}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{patient.phone}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" icon={Eye}>View</Button>
                      <Button size="sm" variant="primary" icon={FileText}>Prescribe</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Patients;