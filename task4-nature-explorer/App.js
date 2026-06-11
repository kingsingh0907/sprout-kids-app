/**
 * Sprout Nature Explorer
 * Main App Entry Point
 * 
 * A camera-based learning app where children photograph nature objects
 * and receive AI identification, fun facts, coins, and badges.
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RewardsProvider } from './src/context/RewardsContext';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import ResultScreen from './src/screens/ResultScreen';
import CollectionScreen from './src/screens/CollectionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <RewardsProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: { backgroundColor: '#1a1a2e' },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Camera" component={CameraScreen} />
          <Stack.Screen name="Result" component={ResultScreen} />
          <Stack.Screen name="Collection" component={CollectionScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </RewardsProvider>
  );
}
