import React, { useState } from 'react';
import { FileText, Plus, Send, Brain } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const Prescriptions = () => {
  const [patientNotes, setPatientNotes] = useState('');
  const [aiSummary, setAiSummary] = useState('');

  const generateSummary = () => {
    setAiSummary('AI Summary: Patient shows symptoms of mild hypertension. Recommended lifestyle changes and medication.');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">E-Prescriptions</h2>
          <p className="text-gray-600 dark:text-gray-400">Create and manage patient prescriptions</p>
        </div>
        <Button icon={Plus}>New Prescription</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Summary Generator */}
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Brain className="text-purple-600" />
            AI Patient Summary Generator
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
            Enter patient notes and let AI create a concise summary
          </p>
          <textarea
            value={patientNotes}
            onChange={(e) => setPatientNotes(e.target.value)}
            placeholder="Enter patient consultation notes, symptoms, diagnosis..."
            className="w-full h-40 px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none resize-none mb-3"
          />
          <Button icon={Brain} onClick={generateSummary} fullWidth>
            Generate AI Summary
          </Button>
          {aiSummary && (
            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <p className="text-sm text-gray-700 dark:text-gray-300">{aiSummary}</p>
            </div>
          )}
        </Card>

        {/* Create Prescription */}
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Create Prescription</h3>
          <div className="space-y-4">
            <Input label="Patient Name" placeholder="Select patient" />
            <Input label="Diagnosis" placeholder="Enter diagnosis" />
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Medications</label>
              <Input placeholder="Medicine name" className="mb-2" />
              <div className="grid grid-cols-2 gap-2 mb-2">
                <Input placeholder="Dosage" />
                <Input placeholder="Duration" />
              </div>
              <Button size="sm" variant="outline" icon={Plus} fullWidth>Add Medicine</Button>
            </div>
            <Input label="Instructions" placeholder="Special instructions" />
            <div className="flex gap-2">
              <Button className="flex-1" icon={FileText}>Generate</Button>
              <Button variant="success" icon={Send}>Send to Patient</Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Prescriptions */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Prescriptions</h3>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl flex justify-between items-center">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Prescription #{i}</h4>
                <p className="text-sm text-gray-500">Patient: John Doe • Date: 2025-01-{10+i}</p>
              </div>
              <Button size="sm" variant="outline" icon={FileText}>View</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Prescriptions;