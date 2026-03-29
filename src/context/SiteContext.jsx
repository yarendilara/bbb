import { createContext, useContext, useState, useEffect } from 'react';
import defaultData from '../data/defaults';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState(() => {
    try {
      const stored = localStorage.getItem('nexus-site-data');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge with defaults to pick up any new fields
        return { ...defaultData, ...parsed };
      }
    } catch (e) {
      // Ignore
    }
    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem('nexus-site-data', JSON.stringify(siteData));
  }, [siteData]);

  function updateSection(key, data) {
    setSiteData((prev) => ({ ...prev, [key]: data }));
  }

  function resetAll() {
    setSiteData(defaultData);
    localStorage.removeItem('nexus-site-data');
  }

  return (
    <SiteContext.Provider value={{ siteData, updateSection, resetAll }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteProvider');
  return ctx;
}
