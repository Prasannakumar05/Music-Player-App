import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SongListScreen from './src/screens/SongListScreen.js';
import SongDetailsScreen from './src/screens/SongDetailsScreen.js';
import { SongProvider } from './src/context/SongContext.js';
import { PlaylistProvider } from './src/context/PlaylistContext.js';
import Player from './src/screens/Player.js';
import MainTabs from './src/navigation/MainTabs.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SongProvider>
      <PlaylistProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="Details" component={SongDetailsScreen} />
            <Stack.Screen name="Player" component={Player} />
          </Stack.Navigator>
        </NavigationContainer>
      </PlaylistProvider>
    </SongProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
