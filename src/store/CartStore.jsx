
import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: [], // initial state of the cart
  addItem: (product) => {
    set((state) => {
      const exists = state.items.find(item => item.id === product.id);
      
      if (exists) { // if exits update the quantity
        return {
          items: state.items.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      } // else add new item to the cart
      return {
        items: [...state.items, { ...product, quantity: 1 }]
      };
    });
  },
  
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter(item => item.id !== productId)
    }));
  },
  
  clearCart: () => {
    set({ items: [] });
  },

  getTotal: () => {
    const items = get().items; 
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },
  
  getItemCount: () => {
    const items = get().items;
    return items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));

export default useCartStore;