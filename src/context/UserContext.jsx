import { createContext, useContext, useState } from 'react';

const UserContext = createContext(); // empty box creation

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);  

  const login = (username) => {
    setUser({
      name: username,
      email: `${username}@email.com`
    });
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}


//custom hook for userContext
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}