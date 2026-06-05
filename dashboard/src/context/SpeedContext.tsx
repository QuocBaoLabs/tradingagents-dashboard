import { createContext, useContext, useState, ReactNode } from 'react';

interface SpeedContextType {
  speed: number;
  setSpeed: (v: number) => void;
}

const SpeedContext = createContext<SpeedContextType>({ speed: 1, setSpeed: () => {} });

export function SpeedProvider({ children }: { children: ReactNode }) {
  const [speed, setSpeed] = useState(1);
  return <SpeedContext.Provider value={{ speed, setSpeed }}>{children}</SpeedContext.Provider>;
}

export const useSpeed = () => useContext(SpeedContext);
