import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#9b59b6', // Purple accent
    background: '#121212', // Deep Gray/Black
    surface: '#1e1e1e', // Lighter Gray
    text: '#ffffff',
    placeholder: '#888888',
    error: '#cf6679',
    notification: '#ff80ab',
  },
  dark: true,
};

export const COLORS = {
  primary: '#9b59b6',
  background: '#121212',
  surface: '#1e1e1e',
  surfaceLight: '#2c2c2c',
  text: '#ffffff',
  textSecondary: '#aaaaaa',
  border: '#333333',
  error: '#cf6679',
  success: '#4caf50',
};
