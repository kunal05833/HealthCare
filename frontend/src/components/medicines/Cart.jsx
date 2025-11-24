import React from 'react';
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { useCartStore } from '../../store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = ({ onCheckout }) => {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCartStore();

  if (items.length === 0) {
    return (
      <Card>
        <div className="text-center py-8">
          <ShoppingCart className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <ShoppingCart size={24} />
          Cart ({getItemCount()} items)
        </h3>
      </div>

      <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {items.map(item => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl"
            >
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ₹{item.price} each
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  
                  <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="mt-2 flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Subtotal:
                </span>
                <span className="font-bold text-gray-900 dark:text-white">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-gray-900 dark:text-white">
            Total Amount:
          </span>
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ₹{getTotal()}
          </span>
        </div>

        <Button fullWidth onClick={onCheckout}>
          Proceed to Checkout
        </Button>
      </div>
    </Card>
  );
};

export default Cart;