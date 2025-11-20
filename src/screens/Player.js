import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import { Feather } from '@expo/vector-icons';

const FALLBACK_MP3 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
const ART_HEIGHT = 320;

export default function Player({ route, navigation }) {
  const song = route?.params?.song;
  const image = route?.params?.artwork;
  const urlParam = route?.params?.url;
  // urlParam may be a string URL or accidentally the song object; handle both
  const urlFromParam = typeof urlParam === 'string' ? urlParam : urlParam?.url;
  const audioUrl = urlFromParam || song?.url || FALLBACK_MP3;
  const soundRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadSound = async () => {
      // audioUrl always set (falls back to FALLBACK_MP3)
      try {
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
        const { sound, status } = await Audio.Sound.createAsync(
          { uri: audioUrl },
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );
        soundRef.current = sound;
        if (!mounted) return;
        setIsPlaying(status.isPlaying || false);
        setDuration(status.durationMillis || 1);
        setPosition(status.positionMillis || 0);
        setLoading(false);
      } catch (e) {
        console.log('Error loading audio', e);
        setLoading(false);
      }
    };

    loadSound();

    return () => {
      mounted = false;
      (async () => {
        try {
          if (soundRef.current) {
            await soundRef.current.unloadAsync();
            soundRef.current = null;
          }
        } catch (e) {
          console.log('Error unloading sound', e);
        }
      })();
    };
  }, [audioUrl]);

  // Rely on the effect cleanup (unmount) to stop/unload audio when the Player
  // screen is removed from the navigation stack. If you instead want to stop
  // on 'blur' (screen loses focus but may remain mounted) we can re-enable
  // a navigation listener — currently we prefer unmount cleanup.

  const onPlaybackStatusUpdate = (status) => {
    if (!status) return;
    if (status.isLoaded) {
      setPosition(status.positionMillis || 0);
      setDuration(status.durationMillis || 1);
      setIsPlaying(status.isPlaying || false);
    } else if (status.error) {
      console.log('Playback error:', status.error);
    }
  };

  const togglePlay = async () => {
    const sound = soundRef.current;
    if (!sound) return;
    try {
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        if (status.isPlaying) await sound.pauseAsync();
        else await sound.playAsync();
      }
    } catch (e) {
      console.log('Play/pause error', e);
    }
  };

  const seekBy = async (ms) => {
    const sound = soundRef.current;
    if (!sound) return;
    try {
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        const newPos = Math.max(0, Math.min((status.durationMillis || duration), (status.positionMillis || 0) + ms));
        await sound.setPositionAsync(newPos);
      }
    } catch (e) {
      console.log('Seek error', e);
    }
  };

  const formatTime = (ms) => {
    const total = Math.floor((ms || 0) / 1000);
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // audioUrl is guaranteed; proceed to render player UI

  const progress = duration > 0 ? Math.min(1, position / duration) : 0;

  return (
    <View style={styles.container}>
          {image ? (
         <Image source={{ uri: image }} style={styles.art} resizeMode="cover" />
      ) : (
        <View style={styles.artIcon}>
          <Feather name="music" size={Math.floor(ART_HEIGHT * 0.45)} color="#666" style={styles.fallbackIcon} />
        </View>
      )}
     
      <Text style={styles.title}>{song?.title || 'Now Playing'}</Text>
      <Text style={styles.artist}>{song?.artist || ''}</Text>

      <View style={styles.progressRow}>
        <Text style={styles.time}>{formatTime(position)}</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.time}>{formatTime(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlBtn} onPress={() => seekBy(-15000)}>
          <Text style={styles.controlText}>◀◀ 15s</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.controlBtn, styles.playBtn]} onPress={togglePlay}>
          <Text style={[styles.controlText, { color: '#fff' }]}>{isPlaying ? 'Pause' : 'Play'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlBtn} onPress={() => seekBy(15000)}>
          <Text style={styles.controlText}>15s ▶▶</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  art: { width: 300, height: 300, borderRadius: 8, backgroundColor: '#ddd' },
  title: { fontSize: 20, fontWeight: '700', marginTop: 16 },
  artist: { fontSize: 16, color: '#666', marginTop: 6 },
  progressRow: { width: '100%', flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  time: { width: 50, textAlign: 'center' },
  progressBar: { flex: 1, height: 6, backgroundColor: '#eee', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#007AFF' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '80%', marginTop: 24 },
  controlBtn: { padding: 10, borderRadius: 8, backgroundColor: '#f0f0f0' },
  playBtn: { paddingHorizontal: 20, backgroundColor: '#007AFF' },
  controlText: { fontSize: 14 },
    artIcon: { width: '100%', height: ART_HEIGHT, borderRadius: 8, backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
});