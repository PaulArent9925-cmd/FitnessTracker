import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, List, Switch, Divider, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Moon, Scale, Timer, User as UserIcon } from 'lucide-react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

export default function SettingsScreen() {
  const { logout, user, isGuest } = useAuth();
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [isMetric, setIsMetric] = React.useState(true);
  const [restTimerEnabled, setRestTimerEnabled] = React.useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView>
        <List.Section>
          <List.Subheader style={styles.subheader}>Account</List.Subheader>
          <List.Item
            title={isGuest ? 'Guest User' : user?.email || 'Logged In'}
            description={isGuest ? 'Sign up to sync data' : 'Manage account'}
            left={props => <List.Icon {...props} icon={() => <UserIcon color={COLORS.textSecondary} size={24} />} />}
            titleStyle={styles.itemTitle}
            descriptionStyle={styles.itemDescription}
          />
        </List.Section>

        <Divider style={styles.divider} />

        <List.Section>
          <List.Subheader style={styles.subheader}>Preferences</List.Subheader>
          <List.Item
            title="Dark Mode"
            left={props => <List.Icon {...props} icon={() => <Moon color={COLORS.textSecondary} size={24} />} />}
            right={() => <Switch value={isDarkMode} onValueChange={setIsDarkMode} color={COLORS.primary} />}
            titleStyle={styles.itemTitle}
          />
          <List.Item
            title="Units"
            description={isMetric ? 'Kilograms (kg)' : 'Pounds (lbs)'}
            left={props => <List.Icon {...props} icon={() => <Scale color={COLORS.textSecondary} size={24} />} />}
            right={() => <Switch value={isMetric} onValueChange={setIsMetric} color={COLORS.primary} />}
            titleStyle={styles.itemTitle}
            descriptionStyle={styles.itemDescription}
          />
        </List.Section>

        <Divider style={styles.divider} />

        <List.Section>
          <List.Subheader style={styles.subheader}>Workout</List.Subheader>
          <List.Item
            title="Auto Rest Timer"
            left={props => <List.Icon {...props} icon={() => <Timer color={COLORS.textSecondary} size={24} />} />}
            right={() => <Switch value={restTimerEnabled} onValueChange={setRestTimerEnabled} color={COLORS.primary} />}
            titleStyle={styles.itemTitle}
          />
          <List.Item
            title="Timer Notifications"
            left={props => <List.Icon {...props} icon={() => <Bell color={COLORS.textSecondary} size={24} />} />}
            titleStyle={styles.itemTitle}
          />
        </List.Section>

        <View style={styles.logoutContainer}>
          <Button
            mode="outlined"
            onPress={logout}
            textColor={COLORS.error}
            style={styles.logoutButton}
          >
            {isGuest ? 'Exit Guest Mode' : 'Log Out'}
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subheader: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  itemTitle: {
    color: COLORS.text,
  },
  itemDescription: {
    color: COLORS.textSecondary,
  },
  divider: {
    backgroundColor: COLORS.border,
    height: 1,
  },
  logoutContainer: {
    padding: 24,
    marginTop: 24,
  },
  logoutButton: {
    borderColor: COLORS.error,
  },
});
