import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { usePlaylist } from '../context/PlaylistContext.js';

export default function AddToPlaylistButton({ song }) {
  const { addToPlaylist } = usePlaylist();
  return (
    <TouchableOpacity onPress={() => addToPlaylist(song)}>
      <Feather name="plus-circle" size={22} color="#007AFF" />
    </TouchableOpacity>
  );
}
