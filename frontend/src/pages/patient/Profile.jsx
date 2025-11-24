import React, { useState } from 'react';
import { User, Phone, Mail, Edit, Heart, Droplet } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuthStore } from '../../store/useAuthStore';
import toast from 'react-hot-toast';

const Profile = () => {
  const { userProfile, updateProfile } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    phone: userProfile?.phone || '',
    age: userProfile?.age || '',
    gender: userProfile?.gender || 'Male',
    bloodGroup: userProfile?.bloodGroup || 'A+'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await updateProfile(formData);
    if (success) {
      setEditing(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Profile Settings
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Personal Information
            </h3>
            {!editing && (
              <Button 
                icon={Edit} 
                variant="outline" 
                size="sm"
                onClick={() => setEditing(true)}
              >
                Edit
              </Button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Full Name" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  icon={User}
                  required
                />
                <Input 
                  label="Phone" 
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  icon={Phone}
                />
              </div>

              <Input 
                label="Email" 
                type="email" 
                value={userProfile?.email}
                disabled
                icon={Mail}
              />

              <div className="grid grid-cols-3 gap-4">
                <Input 
                  label="Age" 
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Gender
                  </label>
                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Blood Group
                  </label>
                  <select 
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <option key={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="submit" icon={Edit}>
                  Update Profile
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      name: userProfile?.name || '',
                      phone: userProfile?.phone || '',
                      age: userProfile?.age || '',
                      gender: userProfile?.gender || 'Male',
                      bloodGroup: userProfile?.bloodGroup || 'A+'
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Full Name</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Phone</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.phone || 'Not provided'}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email</p>
                <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.email}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Age</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.age || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Gender</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{userProfile?.gender || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Blood Group</p>
                  <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Droplet size={16} className="text-red-600" />
                    {userProfile?.bloodGroup || 'Not set'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Health Stats */}
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Heart className="text-red-600" />
            Health Stats
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Health Score</p>
              <p className="text-2xl font-bold text-blue-600">85%</p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Checkups</p>
              <p className="text-2xl font-bold text-green-600">24</p>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Prescriptions</p>
              <p className="text-2xl font-bold text-purple-600">3</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile;