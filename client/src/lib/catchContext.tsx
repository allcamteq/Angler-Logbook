import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Catch, MOCK_CATCHES } from './mockData';

interface CatchContextType {
  catches: Catch[];
  addCatch: (newCatch: Catch) => void;
}

const CatchContext = createContext<CatchContextType | undefined>(undefined);

export function CatchProvider({ children }: { children: ReactNode }) {
  const [catches, setCatches] = useState<Catch[]>(MOCK_CATCHES);

  const addCatch = (newCatch: Catch) => {
    setCatches((prev) => [newCatch, ...prev]);
  };

  return (
    <CatchContext.Provider value={{ catches, addCatch }}>
      {children}
    </CatchContext.Provider>
  );
}

export function useCatches() {
  const context = useContext(CatchContext);
  if (context === undefined) {
    throw new Error('useCatches must be used within a CatchProvider');
  }
  return context;
}
