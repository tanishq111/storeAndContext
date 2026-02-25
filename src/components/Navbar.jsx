import { useUser } from './UserContext';

const Navbar = () => {
  const { user, logout } = useUser();
  
  return (
    <nav style={{ padding: '10px', background: '#eee' }}>
      {user ? (
        <div>
          <span>Welcome, {user.name}! </span>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <span>Please log in</span>
      )}
    </nav>
  );
}

export default Navbar;