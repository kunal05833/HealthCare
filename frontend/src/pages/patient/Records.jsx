import React, { useState } from 'react';
import { FileText, Upload, Download, Share2, Eye, Trash2, Filter, Search, Plus } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';

const Records = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const categories = [
    { type: 'Prescriptions', icon: FileText, count: 8, color: 'blue' },
    { type: 'Lab Reports', icon: FileText, count: 5, color: 'green' },
    { type: 'Bills', icon: FileText, count: 12, color: 'purple' },
    { type: 'X-Rays', icon: Eye, count: 3, color: 'orange' }
  ];

  const documents = [
    { 
      id: 1, 
      name: 'Blood Test Report - Complete Blood Count', 
      type: 'Lab Report',
      date: '2025-11-15', 
      doctor: 'Dr. Sarah Johnson',
      size: '2.4 MB',
      status: 'Reviewed'
    },
    { 
      id: 2, 
      name: 'Prescription - Diabetes Medication', 
      type: 'Prescription',
      date: '2025-11-10', 
      doctor: 'Dr. Michael Chen',
      size: '856 KB',
      status: 'Active'
    },
    { 
      id: 3, 
      name: 'Hospital Bill - Consultation', 
      type: 'Bill',
      date: '2025-11-05', 
      doctor: 'Dr. Sarah Johnson',
      size: '1.2 MB',
      status: 'Paid'
    },
    { 
      id: 4, 
      name: 'X-Ray - Chest PA View', 
      type: 'X-Ray',
      date: '2025-10-28', 
      doctor: 'Dr. Emily Davis',
      size: '5.8 MB',
      status: 'Reviewed'
    },
    { 
      id: 5, 
      name: 'Lipid Profile Test Results', 
      type: 'Lab Report',
      date: '2025-10-20', 
      doctor: 'Dr. Sarah Johnson',
      size: '1.8 MB',
      status: 'Reviewed'
    }
  ];

  const filteredDocs = documents.filter(doc => {
    const matchesFilter = filter === 'all' || doc.type === filter;
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase()) ||
                         doc.doctor.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTypeColor = (type) => {
    switch(type) {
      case 'Lab Report': return 'success';
      case 'Prescription': return 'info';
      case 'Bill': return 'warning';
      case 'X-Ray': return 'purple';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Medical Records
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Your health history in one place
          </p>
        </div>
        <div className="flex gap-2">
          <Button icon={Upload}>Upload Document</Button>
          <Button variant="outline" icon={Plus}>AI Scan Document</Button>
        </div>
      </div>

      {/* AI Document Scanner Promo */}
      <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">AI Document Scanner (OCR)</h3>
            <p className="opacity-90">
              Upload prescriptions, bills, or reports - AI extracts & organizes data automatically
            </p>
          </div>
          <Button variant="secondary" icon={Upload}>
            Scan Now
          </Button>
        </div>
      </Card>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <Card 
            key={i} 
            hover 
            onClick={() => setFilter(cat.type)}
            className={filter === cat.type ? 'ring-2 ring-blue-500' : ''}
          >
            <cat.icon className={`text-${cat.color}-600 dark:text-${cat.color}-400 mb-3`} size={32} />
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">
              {cat.type}
            </h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {cat.count}
            </p>
            <Button size="sm" variant="outline" fullWidth>
              View All
            </Button>
          </Card>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none"
        >
          <option value="all">All Documents</option>
          <option value="Lab Report">Lab Reports</option>
          <option value="Prescription">Prescriptions</option>
          <option value="Bill">Bills</option>
          <option value="X-Ray">X-Rays</option>
        </select>
        <Button icon={Filter} variant="outline">
          More Filters
        </Button>
      </div>

      {/* Documents List */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Recent Documents ({filteredDocs.length})
        </h3>
        <div className="space-y-3">
          {filteredDocs.map(doc => (
            <div 
              key={doc.id} 
              className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors border border-gray-200 dark:border-gray-700"
            >
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
                <FileText className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {doc.name}
                  </h4>
                  <Badge variant={getTypeColor(doc.type)}>
                    {doc.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>{doc.doctor}</span>
                  <span>•</span>
                  <span>{new Date(doc.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{doc.size}</span>
                  <span>•</span>
                  <span className="text-green-600 dark:text-green-400">{doc.status}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" icon={Eye}>
                  View
                </Button>
                <Button size="sm" variant="outline" icon={Download}>
                  Download
                </Button>
                <Button size="sm" variant="outline" icon={Share2}>
                  Share
                </Button>
                <button className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Storage Info */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
              Storage Used
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              2.4 GB of 10 GB used
            </p>
          </div>
          <div className="flex-1 max-w-md mx-8">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600" style={{ width: '24%' }}></div>
            </div>
          </div>
          <Button variant="outline">
            Upgrade Storage
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Records;