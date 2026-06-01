import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, ProgressBar, useTheme, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, Flame, Footprints, Target } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Athlete!</Text>
            <Text style={styles.date}>{new Date().toDateString()}</Text>
          </View>
          <Avatar.Text size={48} label="US" style={{ backgroundColor: COLORS.primary }} />
        </View>

        <Text style={styles.sectionTitle}>Today's Overview</Text>

        <View style={styles.statsRow}>
          <Card style={[styles.statCard, { flex: 1, marginRight: 8 }]}>
            <Card.Content style={styles.statContent}>
              <Flame size={24} color="#ff9800" />
              <Text style={styles.statValue}>1,850</Text>
              <Text style={styles.statLabel}>kcal</Text>
            </Card.Content>
          </Card>
          <Card style={[styles.statCard, { flex: 1, marginLeft: 8 }]}>
            <Card.Content style={styles.statContent}>
              <Footprints size={24} color="#4caf50" />
              <Text style={styles.statValue}>6,432</Text>
              <Text style={styles.statLabel}>Steps</Text>
            </Card.Content>
          </Card>
        </View>

        <Card style={styles.macrosCard}>
          <Card.Content>
            <View style={styles.macroHeader}>
              <Target size={20} color={COLORS.primary} />
              <Text style={styles.macroTitle}>Macros Remaining</Text>
            </View>

            <View style={styles.macroRow}>
              <View style={styles.macroItem}>
                <Text style={styles.macroLabel}>Protein</Text>
                <ProgressBar progress={0.6} color="#4caf50" style={styles.progressBar} />
                <Text style={styles.macroValue}>60g left</Text>
              </View>
              <View style={styles.macroItem}>
                <Text style={styles.macroLabel}>Carbs</Text>
                <ProgressBar progress={0.4} color="#2196f3" style={styles.progressBar} />
                <Text style={styles.macroValue}>120g left</Text>
              </View>
              <View style={styles.macroItem}>
                <Text style={styles.macroLabel}>Fat</Text>
                <ProgressBar progress={0.8} color="#f44336" style={styles.progressBar} />
                <Text style={styles.macroValue}>15g left</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <Card style={styles.activityCard}>
          <Card.Content style={styles.activityContent}>
            <View style={styles.activityIcon}>
              <Activity size={24} color={COLORS.text} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityName}>Upper Body Power</Text>
              <Text style={styles.activityTime}>Yesterday, 45 min</Text>
            </View>
            <Text style={styles.activityVolume}>7.5k kg</Text>
          </Card.Content>
        </Card>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  date: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: COLORS.surface,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  macrosCard: {
    backgroundColor: COLORS.surface,
    marginBottom: 24,
  },
  macroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  macroTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 8,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroItem: {
    flex: 1,
    paddingHorizontal: 4,
  },
  macroLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: 4,
    backgroundColor: COLORS.surfaceLight,
  },
  macroValue: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
  },
  activityCard: {
    backgroundColor: COLORS.surface,
    marginBottom: 16,
  },
  activityContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  activityTime: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  activityVolume: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});
