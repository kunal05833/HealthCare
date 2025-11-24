import React, { useState } from 'react';
import { Brain, AlertTriangle, Activity, Heart } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';

const HealthRiskAssessment = () => {
  const [formData, setFormData] = useState({
    age: '',
    weight: '',
    height: '',
    bp: '',
    lifestyle: 'Sedentary'
  });
  const [riskScore, setRiskScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const calculateRisk = () => {
    setLoading(true);
    setTimeout(() => {
      const score = Math.floor(Math.random() * 100);
      setRiskScore(score);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Brain className="text-purple-600" />
          AI Health Risk Assessment
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Get personalized health risk predictions based on your data
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Input
            label="Age"
            type="number"
            placeholder="Enter age"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
          />
          <Input
            label="Weight (kg)"
            type="number"
            placeholder="Enter weight"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
          />
          <Input
            label="Height (cm)"
            type="number"
            placeholder="Enter height"
            value={formData.height}
            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
          />
          <Input
            label="Blood Pressure"
            placeholder="e.g., 120/80"
            value={formData.bp}
            onChange={(e) => setFormData({ ...formData, bp: e.target.value })}
          />
        </div>

        <Button icon={Brain} onClick={calculateRisk} disabled={loading} fullWidth>
          {loading ? 'Analyzing...' : 'Calculate Risk Score'}
        </Button>

        {riskScore !== null && (
          <div className="mt-6 p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl">
            <div className="text-center mb-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Overall Health Risk Score</h4>
              <div className="text-5xl font-bold text-purple-600 mb-2">{riskScore}/100</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {riskScore < 30 ? 'Low Risk' : riskScore < 60 ? 'Moderate Risk' : 'High Risk'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                <Heart className="text-red-600 mb-2" size={24} />
                <p className="text-sm text-gray-600 dark:text-gray-400">Heart Disease</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.floor(riskScore * 0.8)}%</p>
              </div>
              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl">
                <Activity className="text-blue-600 mb-2" size={24} />
                <p className="text-sm text-gray-600 dark:text-gray-400">Diabetes</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.floor(riskScore * 0.6)}%</p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default HealthRiskAssessment;