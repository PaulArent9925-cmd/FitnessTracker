import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dumbbell } from 'lucide-react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

export default function AuthScreen() {
  const { loginAsGuest } = useAuth();
  const theme = useTheme();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Dumbbell size={48} color={COLORS.primary} />
        <Text style={styles.title}>Fitness Tracker</Text>
        <Text style={styles.subtitle}>Minimalist workout and nutrition tracking.</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          label="Email"
          mode="outlined"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          theme={{ colors: { primary: COLORS.primary } }}
        />
        <TextInput
          label="Password"
          mode="outlined"
          style={styles.input}
          secureTextEntry
          theme={{ colors: { primary: COLORS.primary } }}
        />
        <Button mode="contained" onPress={() => {}} style={styles.button}>
          Log In
        </Button>
        <Button mode="outlined" onPress={() => {}} style={styles.button}>
          Sign Up
        </Button>
      </View>

      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.divider} />
      </View>

      <TouchableOpacity onPress={loginAsGuest} style={styles.guestButton}>
        <Text style={styles.guestButtonText}>Continue as Guest</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  input: {
    marginBottom: 16,
    backgroundColor: COLORS.surface,
  },
  button: {
    marginTop: 8,
    paddingVertical: 6,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    color: COLORS.textSecondary,
    paddingHorizontal: 16,
  },
  guestButton: {
    alignItems: 'center',
    padding: 16,
  },
  guestButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
