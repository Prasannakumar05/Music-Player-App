import React from 'react';
import SongListScreen from './SongListScreen.js';

export default function HomeScreen(props) {
  // Just reuse SongListScreen for now
  return <SongListScreen {...props} />;
}
