import React from 'react';
import { Calendar, Clock, Video, MessageSquare, XCircle } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

const AppointmentCard = ({ appointment, onCancel, userRole }) => {
  const getStatusVariant = (status) => {
    switch (status) {
      case 'Confirmed': return 'success';
      case 'Pending': return 'warning';
      case 'Completed': return 'info';
      case 'Cancelled': return 'danger';
      default: return 'default';
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white">
            {appointment.doctorName || appointment.doctor}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {appointment.doctorSpecialty || appointment.type}
          </p>
        </div>
        <Badge variant={getStatusVariant(appointment.status)}>
          {appointment.status}
        </Badge>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <span>{new Date(appointment.appointmentDate || appointment.date).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <span>{appointment.appointmentTime || appointment.time}</span>
        </div>
      </div>

      {appointment.reason && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <span className="font-semibold">Reason: </span>
          {appointment.reason}
        </p>
      )}

      <div className="flex gap-2 flex-wrap">
        {appointment.status === 'Confirmed' && (
          <>
            <Button size="sm" variant="outline" icon={Video}>
              Join Video Call
            </Button>
            <Button size="sm" variant="outline" icon={MessageSquare}>
              Chat
            </Button>
          </>
        )}
        
        {(appointment.status === 'Pending' || appointment.status === 'Confirmed') && (
          <Button 
            size="sm" 
            variant="danger" 
            icon={XCircle}
            onClick={() => onCancel(appointment.id)}
          >
            Cancel
          </Button>
        )}
      </div>
    </Card>
  );
};

export default AppointmentCard;