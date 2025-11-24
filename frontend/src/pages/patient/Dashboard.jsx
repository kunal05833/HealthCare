import React, { useState } from 'react';
import { Calendar, FileText, Activity, Heart, Brain, Zap, MessageSquare, Pill } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { useAppStore } from '../../store/useAppStore';
import { aiService } from '../../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { userProfile } = useAuthStore();
  const { setShowSymptomChecker, setShowChatbot } = useAppStore();
  const [healthRisk, setHealthRisk] = useState(null);
  const [loading, setLoading] = useState(false);

  const calculateRisk = async () => {
    setLoading(true);
    try {
      const patientData = {
        age: userProfile?.age || 45,
        weight: 78,
        bp: '130/85',
        lifestyle: 'Sedentary',
        familyHistory: 'Diabetes'
      };
      const response = await aiService.analyzeHealthRisk(patientData);
      setHealthRisk(response.riskAnalysis);
      toast.success('Health risk analysis completed');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {userProfile?.name || 'User'}! 👋
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Here's your health overview
          </p>
        </div>
        <Button icon={Zap}>Quick Action</Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <Calendar size={32} className="mb-3" />
          <h3 className="text-2xl font-bold">3</h3>
          <p className="text-blue-100">Upcoming Appointments</p>
        </Card>
        
        <Card hover className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <FileText size={32} className="mb-3" />
          <h3 className="text-2xl font-bold">12</h3>
          <p className="text-purple-100">Medical Records</p>
        </Card>
        
        <Card hover className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <Activity size={32} className="mb-3" />
          <h3 className="text-2xl font-bold">85%</h3>
          <p className="text-green-100">Health Score</p>
        </Card>
        
        <Card hover className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <Heart size={32} className="mb-3" />
          <h3 className="text-2xl font-bold">72</h3>
          <p className="text-orange-100">BPM Heart Rate</p>
        </Card>
      </div>

      {/* AI Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              AI Health Risk Assessment
            </h3>
            <Brain className="text-purple-600 dark:text-purple-400" size={24} />
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Get personalized health risk predictions based on your data
          </p>
          <Button 
            icon={Zap} 
            onClick={calculateRisk} 
            disabled={loading}
            fullWidth
          >
            {loading ? 'Analyzing...' : 'Calculate Risk Score'}
          </Button>
          {healthRisk && (
            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {healthRisk}
              </p>
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Quick Actions
            </h3>
            <Zap className="text-blue-600 dark:text-blue-400" size={24} />
          </div>
          <div className="space-y-3">
            <Button 
              variant="outline" 
              fullWidth
              className="justify-start" 
              icon={MessageSquare}
              onClick={() => setShowSymptomChecker(true)}
            >
              AI Symptom Checker
            </Button>
            <Button 
              variant="outline" 
              fullWidth
              className="justify-start" 
              icon={Calendar}
            >
              Book Appointment
            </Button>
            <Button 
              variant="outline" 
              fullWidth
              className="justify-start" 
              icon={Pill}
            >
              Order Medicines
            </Button>
            <Button 
              variant="outline" 
              fullWidth
              className="justify-start" 
              icon={Activity}
            >
              Book Lab Test
            </Button>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[
            { 
              icon: Calendar, 
              text: 'Appointment with Dr. Sarah Johnson', 
              time: '2 hours ago', 
              color: 'blue' 
            },
            { 
              icon: Pill, 
              text: 'Ordered Paracetamol 500mg', 
              time: '1 day ago', 
              color: 'green' 
            },
            { 
              icon: FileText, 
              text: 'Lab report uploaded', 
              time: '3 days ago', 
              color: 'purple' 
            }
          ].map((item, i) => (
            <div 
              key={i} 
              className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors cursor-pointer"
            >
              <div className={`w-10 h-10 bg-${item.color}-100 dark:bg-${item.color}-900/20 rounded-full flex items-center justify-center`}>
                <item.icon className={`text-${item.color}-600 dark:text-${item.color}-400`} size={20} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">
                  {item.text}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;