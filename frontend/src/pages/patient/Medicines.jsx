import React, { useState } from 'react';
import { ShoppingCart, Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { medicineService } from '../../services/api';
import MedicineCard from '../../components/medicines/MedicineCard';
import Cart from '../../components/medicines/Cart';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Modal from '../../components/common/Modal';
import { useCartStore } from '../../store/useCartStore';

const Medicines = () => {
  const [search, setSearch] = useState('');
  const [showCart, setShowCart] = useState(false);
  const { getItemCount } = useCartStore();

  const { data, isLoading } = useQuery({
    queryKey: ['medicines'],
    queryFn: () => medicineService.getAll({ inStock: 'true' })
  });

  const filteredMedicines = data?.medicines?.filter(med => {
    if (!search) return true;
    return med.name.toLowerCase().includes(search.toLowerCase());
  }) || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Order Medicines
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Fast delivery from verified pharmacies
          </p>
        </div>
        <Button 
          icon={ShoppingCart} 
          onClick={() => setShowCart(true)}
        >
          Cart ({getItemCount()})
        </Button>
      </div>

      <Input
        icon={Search}
        placeholder="Search medicines..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : filteredMedicines.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No medicines found
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedicines.map(medicine => (
            <MedicineCard key={medicine.id} medicine={medicine} />
          ))}
        </div>
      )}

      <Modal
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        title="Shopping Cart"
        size="lg"
      >
        <Cart onCheckout={() => alert('Checkout coming soon!')} />
      </Modal>
    </div>
  );
};

export default Medicines;