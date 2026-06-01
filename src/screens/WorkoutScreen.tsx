import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Card, FAB, Searchbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Play, Plus } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { MOCK_EXERCISES } from '../data/mockData';

export default function WorkoutScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const renderExercise = ({ item }: { item: any }) => (
    <Card style={styles.exerciseCard}>
      <Card.Content style={styles.exerciseContent}>
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.exerciseDetails}>{item.muscleGroup} • {item.equipment}</Text>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Play size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Workouts</Text>
      </View>

      <Searchbar
        placeholder="Search exercises..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
        iconColor={COLORS.textSecondary}
        inputStyle={{ color: COLORS.text }}
      />

      <FlatList
        data={MOCK_EXERCISES}
        renderItem={renderExercise}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />

      <FAB
        icon={() => <Plus size={24} color="#fff" />}
        style={styles.fab}
        onPress={() => {}}
        color="#fff"
      />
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
  searchbar: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: COLORS.surface,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  exerciseCard: {
    backgroundColor: COLORS.surface,
    marginBottom: 12,
  },
  exerciseContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  exerciseDetails: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  playButton: {
    padding: 8,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 20,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
});
