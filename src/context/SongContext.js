import React, { createContext, useState, useEffect } from 'react';
import songsData from '../data/songs.json';

export const SongContext = createContext();

export function SongProvider({ children }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setSongs(songsData);
      setLoading(false);
    }, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <SongContext.Provider value={{ songs, setSongs, loading }}>
      {children}
    </SongContext.Provider>
  );
}
