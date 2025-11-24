import React, { useState } from 'react';
import { useDoctors } from '../../hooks/useDoctors';
import DoctorFilters from '../../components/doctors/DoctorFilters';
import DoctorList from '../../components/doctors/DoctorList';

const Doctors = () => {
  const [filters, setFilters] = useState({
    search: '',
    specialty: 'All Specialties',
    availableOnly: false
  });

  // Build query params
  const queryParams = {};
  if (filters.specialty !== 'All Specialties') {
    queryParams.specialty = filters.specialty;
  }
  if (filters.availableOnly) {
    queryParams.available = 'true';
  }

  const { data, isLoading } = useDoctors(queryParams);

  // Filter doctors based on search
  const filteredDoctors = data?.doctors?.filter(doctor => {
    if (!filters.search) return true;
    const searchLower = filters.search.toLowerCase();
    return (
      doctor.name.toLowerCase().includes(searchLower) ||
      doctor.specialty.toLowerCase().includes(searchLower)
    );
  }) || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Find Doctors
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Search and book appointments with top specialists
        </p>
      </div>

      <DoctorFilters filters={filters} setFilters={setFilters} />

      <DoctorList doctors={filteredDoctors} loading={isLoading} />
    </div>
  );
};

export default Doctors;