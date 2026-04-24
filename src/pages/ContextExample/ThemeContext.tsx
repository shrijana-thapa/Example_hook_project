import { createContext } from 'react';

type ThemeType = {
  theme: string;
  setTheme: (value: string) => void;
};

export const ThemeContext = createContext<ThemeType | null>(null);
