import React, { useState } from 'react';
import { Brain, AlertCircle, Calendar } from 'lucide-react';
import { aiService } from '../../services/api';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import toast from 'react-hot-toast';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quota, setQuota] = useState(null);

  const analyzeSymptoms = async () => {
    if (!symptoms.trim() || symptoms.length < 10) {
      toast.error('Please describe your symptoms in detail (at least 10 characters)');
      return;
    }

    setLoading(true);
    try {
      const response = await aiService.analyzeSymptoms(symptoms);
      setResult(response);
      setQuota(response.quota);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
        <AlertCircle className="text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-1" size={20} />
        <div>
          <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-400 mb-1">
            Medical Disclaimer
          </p>
          <p className="text-sm text-yellow-700 dark:text-yellow-300">
            This is not a medical diagnosis. The AI provides general information only. 
            Please consult a healthcare professional for accurate diagnosis and treatment.
          </p>
        </div>
      </div>

      {/* Quota Display */}
      {quota && (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            AI Usage: {quota.remaining} / {quota.limit} requests remaining today
          </p>
        </div>
      )}

      {/* Input */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          Describe Your Symptoms
        </label>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g., I have a fever (38.5°C), severe headache, body aches, and dry cough for the past 3 days..."
          className="w-full h-32 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none resize-none"
          disabled={loading}
        />
        <p className="text-sm text-gray-500 mt-1">
          {symptoms.length} characters (minimum 10 required)
        </p>
      </div>

      {/* Analyze Button */}
      <Button 
        icon={Brain} 
        onClick={analyzeSymptoms} 
        disabled={loading || !symptoms.trim() || symptoms.length < 10}
        fullWidth
      >
        {loading ? 'Analyzing...' : 'Analyze Symptoms with AI'}
      </Button>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Brain size={18} className="text-blue-600 dark:text-blue-400" />
              AI Analysis Results
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
              {result.analysis}
            </p>
          </div>

          {result.disclaimer && (
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
              <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">
                ⚠️ {result.disclaimer}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button variant="outline" icon={Calendar} fullWidth>
              Book Doctor Appointment
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => {
                setSymptoms('');
                setResult(null);
              }}
            >
              New Check
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;