// import { UserProvider } from 'UserContext';
// import Navbar from './components/Navbar';
// import LoginForm from './components/LoginForm';

// const App = ()=> {
//   return (
//     <UserProvider>
//       <Navbar />
//       <LoginForm />
//       <Profile />
//     </UserProvider>
//   );
// }

// export default App;



import { UserProvider } from './context/UserContext';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <Layout />
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  );
}