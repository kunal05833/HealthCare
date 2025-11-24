import React, { useState } from 'react';
import { Droplet, Heart, Calendar, MapPin, Phone,Clock, Plus, AlertCircle } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';

const BloodBank = () => {
  const bloodGroups = [
    { type: 'A+', units: 45, status: 'Available' },
    { type: 'A-', units: 12, status: 'Low Stock' },
    { type: 'B+', units: 38, status: 'Available' },
    { type: 'B-', units: 8, status: 'Low Stock' },
    { type: 'AB+', units: 25, status: 'Available' },
    { type: 'AB-', units: 5, status: 'Critical' },
    { type: 'O+', units: 52, status: 'Available' },
    { type: 'O-', units: 15, status: 'Available' }
  ];

  const recentDonors = [
    { id: 1, bloodType: 'O+', amount: '350ml', date: '2 days ago', location: 'City Hospital' },
    { id: 2, bloodType: 'A+', amount: '450ml', date: '5 days ago', location: 'Apollo Hospital' },
    { id: 3, bloodType: 'B+', amount: '350ml', date: '1 week ago', location: 'Max Hospital' }
  ];

  const upcomingCamps = [
    { 
      id: 1, 
      name: 'City Hospital Blood Donation Camp', 
      date: 'Nov 25, 2025', 
      time: '9:00 AM - 5:00 PM',
      location: 'City Hospital, Downtown',
      organizer: 'Red Cross Society'
    },
    { 
      id: 2, 
      name: 'Community Blood Drive', 
      date: 'Dec 2, 2025', 
      time: '10:00 AM - 4:00 PM',
      location: 'Community Center, North District',
      organizer: 'Local Health Dept'
    }
  ];

  const getStatusVariant = (status) => {
    switch(status) {
      case 'Available': return 'success';
      case 'Low Stock': return 'warning';
      case 'Critical': return 'danger';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Blood Bank
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Real-time blood availability and donation
          </p>
        </div>
        <div className="flex gap-2">
          <Button icon={Plus} variant="danger">Request Blood</Button>
          <Button icon={Heart} variant="outline">Donate Blood</Button>
        </div>
      </div>

      {/* Emergency Alert */}
      <Card className="bg-gradient-to-r from-red-500 to-pink-600 text-white">
        <div className="flex items-center gap-4">
          <AlertCircle size={48} />
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">Emergency Blood Request</h3>
            <p className="opacity-90">Get instant alerts to nearby donors and blood banks</p>
          </div>
          <Button variant="secondary" icon={AlertCircle}>
            Emergency Request
          </Button>
        </div>
      </Card>

      {/* Blood Availability */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Blood Availability
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {bloodGroups.map(group => (
            <Card key={group.type} hover className="text-center">
              <Droplet className="text-red-600 mx-auto mb-2" size={32} />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {group.type}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {group.units} units
              </p>
              <Badge variant={getStatusVariant(group.status)}>
                {group.status}
              </Badge>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Donors & Camps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Donors */}
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Donors
          </h3>
          <div className="space-y-3">
            {recentDonors.map(donor => (
              <div 
                key={donor.id} 
                className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors"
              >
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                  <Heart className="text-red-600" size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Anonymous Donor
                  </p>
                  <p className="text-sm text-gray-500">
                    Donated {donor.amount} • {donor.date}
                  </p>
                  <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                    <MapPin size={12} />
                    {donor.location}
                  </p>
                </div>
                <Badge variant="info">{donor.bloodType}</Badge>
              </div>
            ))}
          </div>
          <Button variant="outline" fullWidth className="mt-4">
            View All Donors
          </Button>
        </Card>

        {/* Upcoming Camps */}
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Blood Donation Camps
          </h3>
          <div className="space-y-3">
            {upcomingCamps.map(camp => (
              <div 
                key={camp.id} 
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-red-500 transition-colors"
              >
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  {camp.name}
                </h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>{camp.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} />
                    <span>{camp.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>{camp.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    By {camp.organizer}
                  </span>
                  <Button size="sm" variant="outline">
                    Register
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Donor Eligibility */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Donor Eligibility Criteria
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">✅ You can donate if:</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Age between 18-65 years</li>
              <li>• Weight above 50 kg</li>
              <li>• Hemoglobin level above 12.5 g/dL</li>
              <li>• No recent illness or medication</li>
              <li>• 3 months gap from last donation</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">❌ Cannot donate if:</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Pregnant or breastfeeding</li>
              <li>• Recent surgery or tattoo</li>
              <li>• Chronic diseases (diabetes, hypertension)</li>
              <li>• Recent travel to malaria zone</li>
              <li>• Blood-borne infections</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BloodBank;