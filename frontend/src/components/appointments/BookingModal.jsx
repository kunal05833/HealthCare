import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import { useCreateAppointment } from '../../hooks/useAppointments';
import toast from 'react-hot-toast';

const BookingModal = ({ doctor, onClose }) => {
  const [formData, setFormData] = useState({
    appointmentDate: '',
    appointmentTime: '',
    type: 'Consultation',
    reason: '',
    notes: ''
  });

  const createAppointment = useCreateAppointment();

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    '05:00 PM', '05:30 PM'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.appointmentDate || !formData.appointmentTime) {
      toast.error('Please select date and time');
      return;
    }

    try {
      await createAppointment.mutateAsync({
        doctorId: doctor.id,
        ...formData
      });
      onClose();
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Doctor Info */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {doctor?.name?.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {doctor?.name}
            </h3>
            <p className="text-sm text-blue-600 dark:text-blue-400">
              {doctor?.specialty}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Fee: ₹{doctor?.fee}
            </p>
          </div>
        </div>
      </div>

      {/* Date Selection */}
      <Input
        label="Select Date"
        type="date"
        icon={Calendar}
        value={formData.appointmentDate}
        onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
        required
        min={new Date().toISOString().split('T')[0]}
      />

      {/* Time Slot Selection */}
      <div>
        <label className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
          Select Time Slot <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map(slot => (
            <button
              key={slot}
              type="button"
              onClick={() => setFormData({ ...formData, appointmentTime: slot })}
              className={`
                p-2 rounded-lg text-sm font-medium transition-all
                ${formData.appointmentTime === slot
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }
              `}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* Appointment Type */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Appointment Type <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none"
          required
        >
          <option value="Consultation">Consultation</option>
          <option value="Checkup">Checkup</option>
          <option value="Follow-up">Follow-up</option>
        </select>
      </div>

      {/* Reason */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Reason for Visit
        </label>
        <textarea
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          placeholder="Brief description of your health concern..."
          className="w-full h-24 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Additional Notes (Optional)
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional information you'd like to share..."
          className="w-full h-20 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>

      {/* Submit */}
      <div className="flex gap-3">
        <Button
          type="submit"
          fullWidth
          disabled={createAppointment.isLoading}
        >
          {createAppointment.isLoading ? 'Booking...' : 'Confirm Booking'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={createAppointment.isLoading}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default BookingModal;