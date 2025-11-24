import React from 'react';
import { Pill, Plus, ShoppingCart } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useCartStore } from '../../store/useCartStore';

const MedicineCard = ({ medicine }) => {
  const { addItem } = useCartStore();

  return (
    <Card hover>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            {medicine.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {medicine.chemist}
          </p>
        </div>
        <Pill className="text-blue-600 dark:text-blue-400" size={24} />
      </div>

      {medicine.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {medicine.description}
        </p>
      )}
      
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Price</span>
          <span className="font-bold text-gray-900 dark:text-white text-lg">
            ₹{medicine.price}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Stock</span>
          <Badge variant={medicine.stock > 50 ? 'success' : medicine.stock > 0 ? 'warning' : 'danger'}>
            {medicine.stock > 0 ? `${medicine.stock} available` : 'Out of stock'}
          </Badge>
        </div>
      </div>

      <div className="flex gap-2">
        <Button 
          variant="primary" 
          className="flex-1" 
          size="sm"
          icon={Plus}
          onClick={() => addItem(medicine)}
          disabled={medicine.stock === 0}
        >
          Add to Cart
        </Button>
        <Button variant="outline" size="sm">
          Details
        </Button>
      </div>
    </Card>
  );
};

export default MedicineCard;