import { memo, useContext } from 'react';
// import { contextVariable } from './createContext';
import { ThemeContext } from './ThemeContext';

const ThemeComponent = () => {
  const context = useContext(ThemeContext);
  // const context = useContext(contextVariable);

  if (!context) return null;

  const { theme } = context;
  console.log('ThemeComponent render', theme);
  return <div> theme component: {theme}</div>;
};
export default memo(ThemeComponent);
