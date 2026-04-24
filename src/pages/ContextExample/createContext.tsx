import { createContext } from 'react';

type AppContextType = {
  user: string;
  theme: string;
  setUser: (value: string) => void;
  setTheme: (value: string) => void;
};

export const contextVariable = createContext<AppContextType | null>(null);
