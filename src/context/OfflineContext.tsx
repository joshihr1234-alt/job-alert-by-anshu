import React, { createContext, useContext, useState } from 'react';

interface OfflineContextType {
  isOffline: boolean;
  toggleOfflineMode: () => void;
  setOffline: (status: boolean) => void;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export const OfflineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOffline, setIsOffline] = useState<boolean>(false);

  const toggleOfflineMode = () => {
    setIsOffline((prev) => !prev);
  };

  const setOffline = (status: boolean) => {
    setIsOffline(status);
  };

  return (
    <OfflineContext.Provider value={{ isOffline, toggleOfflineMode, setOffline }}>
      {children}
    </OfflineContext.Provider>
  );
};

export const useOffline = () => {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};
