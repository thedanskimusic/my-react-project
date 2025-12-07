import type { User } from '../types/User';
import { UserCard } from './UserCard';

interface UserListProps {
  users: User[];
  onDeleteUser: (id: number) => void; // Add the callback type
}

export function UserList({ users, onDeleteUser }: UserListProps) {
  return (
    <div>
      {users.map((user) => (
        // Pass the function down one more level to the Card
        <UserCard key={user.id} user={user} onDelete={onDeleteUser} />
      ))}
    </div>
  );
}