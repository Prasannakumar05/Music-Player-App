import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { usePlaylist } from '../context/PlaylistContext.js';
import { Feather } from '@expo/vector-icons';

export default function PlaylistScreen() {
  const { playlist, removeFromPlaylist } = usePlaylist();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Playlist</Text>
      <FlatList
        data={playlist}
        keyExtractor={(item) => item.url}
        ListEmptyComponent={<Text style={styles.empty}>No songs in playlist.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.title}>{item.title}</Text>
            <TouchableOpacity onPress={() => removeFromPlaylist(item.url)}>
              <Feather name="trash" size={20} color="#d00" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16, flex: 1 },
  empty: { color: '#666', marginTop: 40, textAlign: 'center' },
});
