import React from 'react';
import { Star, MapPin, Calendar, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

const DoctorCard = ({ doctor, onBook, onView }) => {
  return (
    <Card hover>
      <div className="text-center mb-4">
        <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
          {doctor.name?.charAt(0)}
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {doctor.name}
        </h3>
        <p className="text-blue-600 dark:text-blue-400 font-medium">
          {doctor.specialty}
        </p>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Experience</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {doctor.experience}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Consultation Fee</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            ₹{doctor.fee}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Rating</span>
          <div className="flex items-center gap-1">
            <Star className="text-yellow-500 fill-yellow-500" size={16} />
            <span className="font-semibold text-gray-900 dark:text-white">
              {doctor.rating}
            </span>
          </div>
        </div>

        {doctor.hospital && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <MapPin size={14} />
            <span>{doctor.hospital}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Button 
          variant={doctor.available ? "primary" : "secondary"} 
          className="flex-1" 
          size="sm"
          disabled={!doctor.available}
          onClick={() => onBook(doctor)}
          icon={Calendar}
        >
          {doctor.available ? 'Book Now' : 'Unavailable'}
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          icon={Eye}
          onClick={() => onView(doctor)}
        >
          View
        </Button>
      </div>
      
      {doctor.available && (
        <div className="mt-3">
          <Badge variant="success">Available Today</Badge>
        </div>
      )}
    </Card>
  );
};

export default DoctorCard;