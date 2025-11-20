import React, { createContext, useContext, useState } from 'react';

const PlaylistContext = createContext();

export function PlaylistProvider({ children }) {
  const [playlist, setPlaylist] = useState([]);

  const addToPlaylist = (song) => {
    setPlaylist((prev) => prev.find((s) => s.url === song.url) ? prev : [...prev, song]);
  };

  const removeFromPlaylist = (url) => {
    setPlaylist((prev) => prev.filter((s) => s.url !== url));
  };

  return (
    <PlaylistContext.Provider value={{ playlist, addToPlaylist, removeFromPlaylist }}>
      {children}
    </PlaylistContext.Provider>
  );
}

export const usePlaylist = () => useContext(PlaylistContext);
