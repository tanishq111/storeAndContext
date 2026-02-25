import { useState } from 'react';
import { useUser } from './Userontext';

function LoginForm() {
  const [username, setUsername] = useState('');
  const { login, user } = useUser();
  
  if (user) {
    return <p>You're already logged in as {user.name}!</p>;
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();
    login(username);  
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter username"
      />
      <button type="submit">Login</button>
    </form>
  );
}