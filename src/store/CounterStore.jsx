import { create } from "zustand";


const useCounterStore = create((set) => ({
    count: 0, // initial state of the store
    increment: () => set((state) => ({ count: state.count + 1 })),
    decrement: () => set((state) => ({ count: state.count - 1 })),
    reset: () => set({ count: 0 }), // count : state.count :0s
}));

export default useCounterStore;