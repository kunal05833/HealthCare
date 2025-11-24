import React from 'react';
import { Plus } from 'lucide-react';
import { useAppointments, useCancelAppointment } from '../../hooks/useAppointments';
import AppointmentCard from '../../components/appointments/AppointmentCard';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useAuthStore } from '../../store/useAuthStore';

const Appointments = () => {
  const { data, isLoading } = useAppointments();
  const cancelAppointment = useCancelAppointment();
  const { userProfile } = useAuthStore();

  const handleCancel = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await cancelAppointment.mutateAsync(appointmentId);
      } catch (error) {
        console.error('Cancel failed:', error);
      }
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  const appointments = data?.appointments || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            My Appointments
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your appointments
          </p>
        </div>
        <Button icon={Plus}>Book New</Button>
      </div>

      {appointments.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No appointments found
            </p>
            <Button icon={Plus}>Book Your First Appointment</Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {appointments.map(appointment => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onCancel={handleCancel}
              userRole={userProfile?.role}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Appointments;