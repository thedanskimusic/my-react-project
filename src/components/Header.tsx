import { useAuth } from '../context/AuthContext';

export function Header() {
  const { user, login, logout } = useAuth();

  return (
    <header style={{ padding: '10px', borderBottom: '2px solid black', display: 'flex', justifyContent: 'space-between' }}>
      <strong>User Manager Pro</strong>
      {user ? (
        <div>
          <span>Welcome, {user}! </span>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <button onClick={() => login('AdminUser')}>Login as Admin</button>
      )}
    </header>
  );
}