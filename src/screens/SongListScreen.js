import React, { useContext } from 'react';
import { View, FlatList, ActivityIndicator, SafeAreaView } from 'react-native';
import { SongContext } from '../context/SongContext.js';
import SongItem from '../components/SongItem.js';
import { downloadSong } from '../utils/download.js';

export default function SongListScreen({ navigation }) {
  const { songs, loading } = useContext(SongContext);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.url}
        renderItem={({ item }) => (
          <SongItem
            item={item}
            onPress={(song) => navigation.navigate('Details', { song })}
            onDownload={(song) => downloadSong(song)}
            onPlay={(song) => navigation.navigate('Player', { url: song.url,artwork: song.artwork })}
          />
        )}
      />
    </SafeAreaView>
  );
}
