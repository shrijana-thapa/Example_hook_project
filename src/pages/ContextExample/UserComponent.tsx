import { useContext } from 'react';
// import { contextVariable } from './createContext';
import { UserContext } from './UserContext';

export const UserComponent = () => {
  //   const context = useContext(contextVariable);
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('UserComponent must be used inside UserProvider');
  }

  const { user, setUser } = context;
  console.log('UserComponent render', user);
  return (
    <div>
      <h2>User: {user}</h2>
      <button onClick={() => setUser('Sita')}>Change User</button>
    </div>
  );
};
