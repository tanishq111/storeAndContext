import {create} from 'zustand';
// create -> will create a store and return a hook to use the store

const useToyStore = create((set) => ({
    toys : [ // initial state of the store
        {id: 1, name: 'Toy Car', price: 10},
        {id: 2, name: 'Doll', price: 15},
        {id: 3, name: 'Puzzle', price: 20},
    ],

    addToy: (toy) => set((state) => ({toys: [...state.toys, toy]})),

    removeToy: (id) => set((state) => ({toys: state.toys.filter(toy => toy.id !== id)})),
}));


export default useToyStore;