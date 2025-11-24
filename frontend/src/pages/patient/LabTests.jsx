import React, { useState } from 'react';
import { Activity, Upload, Clock, MapPin } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const LabTests = () => {
  const tests = [
    { 
      id: 1, 
      name: 'Complete Blood Count (CBC)', 
      price: 300, 
      time: '24 hours',
      description: 'Measures different components of blood',
      category: 'Blood Test'
    },
    { 
      id: 2, 
      name: 'Lipid Profile', 
      price: 500, 
      time: '48 hours',
      description: 'Checks cholesterol and triglycerides',
      category: 'Blood Test'
    },
    { 
      id: 3, 
      name: 'Thyroid Test (T3, T4, TSH)', 
      price: 400, 
      time: '24 hours',
      description: 'Evaluates thyroid function',
      category: 'Hormone Test'
    },
    { 
      id: 4, 
      name: 'Blood Sugar (Fasting)', 
      price: 150, 
      time: '12 hours',
      description: 'Measures blood glucose levels',
      category: 'Diabetes'
    },
    { 
      id: 5, 
      name: 'Liver Function Test (LFT)', 
      price: 600, 
      time: '24 hours',
      description: 'Assesses liver health',
      category: 'Organ Function'
    },
    { 
      id: 6, 
      name: 'Kidney Function Test (KFT)', 
      price: 550, 
      time: '24 hours',
      description: 'Evaluates kidney performance',
      category: 'Organ Function'
    }
  ];

  const [selectedTests, setSelectedTests] = useState([]);

  const handleBookTest = (test) => {
    if (selectedTests.find(t => t.id === test.id)) {
      setSelectedTests(selectedTests.filter(t => t.id !== test.id));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const totalPrice = selectedTests.reduce((sum, test) => sum + test.price, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Lab Tests
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Book diagnostic tests at home
          </p>
        </div>
        <Button icon={Upload}>Upload Prescription</Button>
      </div>

      {/* Selected Tests Summary */}
      {selectedTests.length > 0 && (
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-800">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Selected Tests: {selectedTests.length}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {selectedTests.map(t => t.name).join(', ')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ₹{totalPrice}
              </p>
              <Button size="sm" className="mt-2">
                Book Now
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tests.map(test => (
          <Card key={test.id} hover>
            <div className="flex items-start justify-between mb-3">
              <Activity className="text-purple-600 dark:text-purple-400" size={32} />
              <Badge variant="info">{test.category}</Badge>
            </div>
            
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
              {test.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {test.description}
            </p>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                  <Clock size={14} />
                  Report Time
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {test.time}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Price</span>
                <span className="font-bold text-gray-900 dark:text-white text-lg">
                  ₹{test.price}
                </span>
              </div>
            </div>

            <Button 
              fullWidth 
              size="sm"
              variant={selectedTests.find(t => t.id === test.id) ? "success" : "primary"}
              onClick={() => handleBookTest(test)}
            >
              {selectedTests.find(t => t.id === test.id) ? '✓ Added' : 'Add to Cart'}
            </Button>
          </Card>
        ))}
      </div>

      {/* Home Sample Collection */}
      <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Home Sample Collection</h3>
            <p className="opacity-90 mb-2">Free sample collection at your doorstep</p>
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={16} />
              <span>Available in your area</span>
            </div>
          </div>
          <Button variant="secondary">Schedule Collection</Button>
        </div>
      </Card>
    </div>
  );
};

export default LabTests;