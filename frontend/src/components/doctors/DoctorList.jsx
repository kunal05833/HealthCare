import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DoctorCard from './DoctorCard';
import LoadingSpinner from '../common/LoadingSpinner';
import Modal from '../common/Modal';
import Button from '../common/Button';
import BookingModal from '../appointments/BookingModal';

const DoctorList = ({ doctors, loading }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleBook = (doctor) => {
    setSelectedDoctor(doctor);
    setShowBooking(true);
  };

  const handleView = (doctor) => {
    setSelectedDoctor(doctor);
    setShowDetails(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!doctors || doctors.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No doctors found. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
      >
        <AnimatePresence>
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <DoctorCard 
                doctor={doctor} 
                onBook={handleBook}
                onView={handleView}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Booking Modal */}
      <Modal
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
        title="Book Appointment"
        size="lg"
      >
        <BookingModal 
          doctor={selectedDoctor} 
          onClose={() => setShowBooking(false)} 
        />
      </Modal>

      {/* Doctor Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Doctor Details"
        size="md"
      >
        {selectedDoctor && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                {selectedDoctor.name?.charAt(0)}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {selectedDoctor.name}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium">
                {selectedDoctor.specialty}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Experience:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {selectedDoctor.experience}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Education:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {selectedDoctor.education || 'MBBS, MD'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Hospital:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {selectedDoctor.hospital || 'Multiple Locations'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Fee:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ₹{selectedDoctor.fee}
                </span>
              </div>
            </div>

            <Button 
              fullWidth 
              onClick={() => {
                setShowDetails(false);
                handleBook(selectedDoctor);
              }}
            >
              Book Appointment
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
};

export default DoctorList;