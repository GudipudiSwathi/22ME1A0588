import React, { createContext, useContext, useState } from 'react';

const URLContext = createContext();

export const useURLContext = () => {
  const context = useContext(URLContext);
  if (!context) {
    throw new Error('useURLContext must be used within a URLProvider');
  }
  return context;
};

export const URLProvider = ({ children }) => {
  const [urls, setUrls] = useState([]);

  const addURL = (url) => {
    setUrls(prev => [...prev, url]);
  };

  const incrementClicks = (shortCode) => {
    setUrls(prev => prev.map(url => 
      url.shortCode === shortCode ? { ...url, clicks: url.clicks + 1 } : url
    ));
  };

  return (
    <URLContext.Provider value={{ urls, addURL, incrementClicks }}>
      {children}
    </URLContext.Provider>
  );
};
