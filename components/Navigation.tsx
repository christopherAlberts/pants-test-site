import React, { createContext, useContext, useState, ReactNode, PropsWithChildren } from 'react';
import { RoomType } from '../types';

interface NavigationContextType {
  currentRoom: RoomType;
  navigateTo: (room: RoomType) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider = ({ children }: PropsWithChildren<{}>) => {
  const [currentRoom, setCurrentRoom] = useState<RoomType>(RoomType.OUTSIDE);

  const navigateTo = (room: RoomType) => {
    setCurrentRoom(room);
  };

  return (
    <NavigationContext.Provider value={{ currentRoom, navigateTo }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within NavigationProvider');
  return context;
};