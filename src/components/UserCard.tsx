import type { User } from '../types/User';
import { useAuth } from '../context/AuthContext'; // Import our consumer hook

interface UserCardProps {
  user: User;
  onDelete: (id: number) => void;
}

export function UserCard({ user, onDelete }: UserCardProps) {
  const { user: loggedInUser } = useAuth(); // Grab global auth state

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      
      {/* RBAC Logic: Only show delete if a user is logged in */}
      {loggedInUser ? (
        <button 
          className="btn-delete" /* <--- Matches your new high-contrast CSS */
          onClick={() => onDelete(user.id)}
        >
          Terminate Instance (Delete User)
        </button>
      ) : (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          <em>Permission Required: Login to modify users</em>
        </p>
      )}
    </div>
  );
}