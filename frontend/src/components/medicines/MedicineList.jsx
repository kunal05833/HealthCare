import React from 'react';
import { motion } from 'framer-motion';
import MedicineCard from './MedicineCard';
import LoadingSpinner from '../common/LoadingSpinner';

const MedicineList = ({ medicines, loading }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!medicines || medicines.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No medicines found. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {medicines.map((medicine, index) => (
        <motion.div
          key={medicine.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <MedicineCard medicine={medicine} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default MedicineList;