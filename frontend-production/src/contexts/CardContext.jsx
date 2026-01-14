import { createContext, useContext } from 'react';

const CardContext = createContext();

export const useCardContext = () => {
  const context = useContext(CardContext);
  // Return context or default value if used outside provider
  return context || { isNested: false };
};

export const CardProvider = ({ children }) => {
  const value = {
    isNested: true,
  };

  return <CardContext.Provider value={value}>{children}</CardContext.Provider>;
};
