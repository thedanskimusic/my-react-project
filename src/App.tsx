import './App.css';
import { useFetch } from './hooks/useFetch';
import { UserList } from './components/UserList';
import type { User } from './types/User';
import { Header } from './components/Header';

function App() {
  const { data: users, isLoading, error, setData } = useFetch<User[]>('https://jsonplaceholder.typicode.com/users');

  const deleteUser = (id: number) => {
    if (users) {
      setData(users.filter(user => user.id !== id));
    }
  };

  if (isLoading) return <div>Loading Service...</div>;
  if (error) return <div>Error in Service: {error}</div>;

  return (
    <div className="App">
      <Header />
      <h1>Module 3: Custom Hook Architecture</h1>
      {/* We use an empty array as fallback if users is null */}
      <UserList users={users || []} onDeleteUser={deleteUser} />
    </div>
  );
}

export default App;