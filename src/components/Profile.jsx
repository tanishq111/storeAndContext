import { useUser } from './UserContext';

function Profile() {
  const { user } = useUser();
  
  if (!user) {
    return <p>Please login to see your profile.</p>;
  }
  
  return (
    <div>
      <h2>Your Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default Profile;