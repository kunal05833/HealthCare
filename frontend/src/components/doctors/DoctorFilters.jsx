import React from 'react';
import { Search, Filter } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';

const DoctorFilters = ({ filters, setFilters }) => {
  const specialties = [
    'All Specialties',
    'Cardiologist',
    'Neurologist',
    'Pediatrician',
    'Orthopedic',
    'Dermatologist',
    'Psychiatrist',
    'General Physician'
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <Input 
            icon={Search} 
            placeholder="Search by doctor name or specialty..." 
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>

        {/* Specialty Filter */}
        <select 
          value={filters.specialty}
          onChange={(e) => setFilters({ ...filters, specialty: e.target.value })}
          className="px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none min-w-[200px]"
        >
          {specialties.map(specialty => (
            <option key={specialty} value={specialty}>
              {specialty}
            </option>
          ))}
        </select>

        {/* Availability Filter */}
        <label className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer hover:border-blue-500 transition-colors">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => setFilters({ ...filters, availableOnly: e.target.checked })}
            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            Available Only
          </span>
        </label>

        {/* Advanced Filters Button */}
        <Button icon={Filter} variant="outline">
          More Filters
        </Button>
      </div>
    </div>
  );
};

export default DoctorFilters;