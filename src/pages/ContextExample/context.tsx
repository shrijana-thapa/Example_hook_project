import { useMemo, useState } from 'react';
// import { contextVariable } from './createContext';
import ThemeComponent from './ThemeComponent';
import { UserComponent } from './UserComponent';
import { UserContext } from './UserContext';
import { ThemeContext } from './ThemeContext';

export const Context = () => {
  console.log('Context render');
  const [user, setUser] = useState('Ram');
  const [theme, setTheme] = useState('light');
  const userContextValue = useMemo(() => ({ user, setUser }), [user]);
  const themeContextValue = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    // <contextVariable.Provider value={{ user, theme, setUser, setTheme }}>
    //   <ThemeComponent />
    //   <UserComponent />
    // </contextVariable.Provider>
    <UserContext.Provider value={userContextValue}>
      <ThemeContext.Provider value={themeContextValue}>
        <UserComponent />
        <ThemeComponent />
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
};
