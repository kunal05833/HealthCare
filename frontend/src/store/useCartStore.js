import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      // Add item to cart
      addItem: (medicine) => {
        const items = get().items;
        const existingItem = items.find(item => item.id === medicine.id);

        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === medicine.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({
            items: [...items, { ...medicine, quantity: 1 }]
          });
        }

        toast.success(`${medicine.name} added to cart`);
      },

      // Remove item from cart
      removeItem: (medicineId) => {
        set({
          items: get().items.filter(item => item.id !== medicineId)
        });
        toast.success('Item removed from cart');
      },

      // Update quantity
      updateQuantity: (medicineId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(medicineId);
          return;
        }

        set({
          items: get().items.map(item =>
            item.id === medicineId
              ? { ...item, quantity }
              : item
          )
        });
      },

      // Clear cart
      clearCart: () => {
        set({ items: [] });
      },

      // Get total
      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + (item.price * item.quantity),
          0
        );
      },

      // Get item count
      getItemCount: () => {
        return get().items.reduce(
          (count, item) => count + item.quantity,
          0
        );
      }
    }),
    {
      name: 'cart-storage'
    }
  )
);