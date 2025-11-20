import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { downloadSong } from '../utils/download.js';
import { Feather } from '@expo/vector-icons';
import AddToPlaylistButton from '../components/AddToPlaylistButton.js';

const ART_HEIGHT = 320;

export default function SongDetailsScreen({ route, navigation }) {
  const { song } = route.params;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {song.artwork ? (
        <Image source={{ uri: song.artwork }} style={styles.art} />
      ) : (
        <View style={styles.art}>
          <Feather name="music" size={Math.floor(ART_HEIGHT * 0.45)} color="#666" style={styles.fallbackIcon} />
        </View>
      )}

      <Text style={styles.title}>{song.title}</Text>
      <Text style={styles.artist}>{song.artist || 'Unknown'}</Text>
      {song.playlist && <Text style={styles.playlist}>Playlists: {song.playlist.join(', ')}</Text>}

      <TouchableOpacity style={styles.downloadBtn} onPress={() => downloadSong(song)}>
        <Feather name="download" size={18} color="#fff" style={styles.icon} />
        <Text style={styles.btnText}>Download</Text>
      </TouchableOpacity>
      <View style={{ marginTop: 10 }}>
        <AddToPlaylistButton song={song} />
      </View>

      <TouchableOpacity
        style={[styles.downloadBtn, styles.playBtn]}
        onPress={() =>navigation.navigate('Player', { url: song.url,artwork: song.artwork })}
      >
        <Feather name="play" size={18} color="#fff" style={styles.icon} />
        <Text style={styles.btnText}>Play</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center'},
  art: { width: '100%', height: ART_HEIGHT, borderRadius: 8, backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  title: { fontSize: 20, fontWeight: '700', marginTop: 16 },
  artist: { fontSize: 16, color: '#666', marginTop: 6 },
  playlist: { marginTop: 10, color: '#333' },
  downloadBtn: { marginTop: 20, backgroundColor: '#28a745', padding: 12, borderRadius: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  playBtn: { backgroundColor: '#007AFF', marginTop: 12 },
  icon: { marginRight: 8 },
  btnText: { color: '#fff' },
  fallbackIcon: { },
});
