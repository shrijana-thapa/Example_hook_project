import type { User } from '../Types/userTypes';
import { useFetch } from '../hooks/useFetch';

export const Users = () => {
  const { data, loading } = useFetch('http://localhost:3000/users');

  if (loading) return <p>Loading Users...</p>;

  return (
    <div>
      <h2>Users</h2>
      {data.map((user: User) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
};
