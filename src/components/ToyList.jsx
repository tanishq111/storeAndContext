import useToyStore from "../store/ToyStore";
import useCounterStore from "../store/CounterStore";
import useCartStore from "../store/CartStore";

// this component will only add a toy
const ToyList = () => {
    //const {toys, addToy, removeToy} = useToyStore();

    // const toys = useToyStore((state) => state.toys);
    // const addToy = useToyStore((state) => state.addToy);
    // const removeToy = useToyStore((state) => state.removeToy);

    // simple button to add a new toy // this will re-render the toyList component only


    const store = useToyStore(); // this will re-render the toyList component only when the toys array changes
    store.addToy({id: 4, name: 'Action Figure', price: 25}); // this will add a new toy to the store and re-render the toyList component only
    const increment = useCounterStore((state) => state.increment); // method to increment the count
    const decrement = useCounterStore((state) => state.decrement); // method to decrement the count
    const reset = useCounterStore((state) => state.reset); // method to reset the count to 0
    const count = useCounterStore((state) => state.count);



    const itemCount = useCartStore((state) => state.getItemCount()); 
};