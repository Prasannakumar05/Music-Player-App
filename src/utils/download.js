// Use the legacy filesystem API to keep `downloadAsync` behavior and avoid
// deprecation warnings on Expo SDK 54. Migrating to the new File/Directory
// API is recommended long-term but requires more changes.
import * as FileSystem from 'expo-file-system/legacy';
import { Alert } from 'react-native';

export async function downloadSong(song) {
  try {
    const uri = song.url;
    const filename = uri.split('/').pop();
    // Save to documentDirectory so files persist across app restarts.
    const fileUri = FileSystem.documentDirectory + filename;

    // `downloadAsync` is the straightforward non-resumable API.
    const { uri: localUri } = await FileSystem.downloadAsync(uri, fileUri);

    Alert.alert('Download finished', `Saved to: ${localUri}`);
    return localUri;
  } catch (err) {
    console.error(err);
    Alert.alert('Download error', err.message);
  }
}
