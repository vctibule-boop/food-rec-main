import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;

  return React.createElement(
    ThemeProvider,
    { value: theme },
    React.createElement(
      Stack,
      null,
      React.createElement(Stack.Screen, {
        name: 'index',
        options: { headerShown: false },
      }),
      React.createElement(Stack.Screen, {
        name: 'RecommendationScreen',
        options: {
          title: 'Recommendations',
          headerStyle: { backgroundColor: '#FFFBF7' },
          headerShadowVisible: false,
          headerTintColor: '#111',
          headerTitleStyle: { fontWeight: '700' },
        },
      }),
      React.createElement(Stack.Screen, {
        name: 'AcceptedRestaurantScreen',
        options: {
          title: 'Your Pick',
          headerStyle: { backgroundColor: '#FFFBF7' },
          headerShadowVisible: false,
          headerTintColor: '#111',
          headerTitleStyle: { fontWeight: '700' },
        },
      })
    )
  );
}