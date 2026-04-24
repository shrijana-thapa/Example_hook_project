import { createContext } from 'react';
type UserType = {
  user: string;
  setUser: (value: string) => void;
};

export const UserContext = createContext<UserType | null>(null);
