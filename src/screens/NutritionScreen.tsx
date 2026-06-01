import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Card, FAB, Searchbar, ProgressBar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { MOCK_FOODS } from '../data/mockData';

export default function NutritionScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const renderFood = ({ item }: { item: any }) => (
    <Card style={styles.foodCard}>
      <Card.Content style={styles.foodContent}>
        <View style={styles.foodInfo}>
          <Text style={styles.foodName}>{item.name}</Text>
          <Text style={styles.foodDetails}>
            {item.servingSize} • {item.calories} kcal
          </Text>
          <View style={styles.macrosRow}>
            <Text style={[styles.macroText, { color: '#4caf50' }]}>P: {item.protein}g</Text>
            <Text style={[styles.macroText, { color: '#2196f3' }]}>C: {item.carbs}g</Text>
            <Text style={[styles.macroText, { color: '#f44336' }]}>F: {item.fat}g</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nutrition</Text>
      </View>

      <Card style={styles.summaryCard}>
        <Card.Content>
          <View style={styles.caloriesRow}>
            <View>
              <Text style={styles.caloriesLabel}>Consumed</Text>
              <Text style={styles.caloriesValue}>1,250</Text>
            </View>
            <View style={styles.circleDivider} />
            <View>
              <Text style={styles.caloriesLabel}>Remaining</Text>
              <Text style={styles.caloriesValue}>750</Text>
            </View>
          </View>
          <ProgressBar progress={0.62} color={COLORS.primary} style={styles.mainProgress} />
        </Card.Content>
      </Card>

      <Searchbar
        placeholder="Search foods..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
        iconColor={COLORS.textSecondary}
        inputStyle={{ color: COLORS.text }}
      />

      <FlatList
        data={MOCK_FOODS}
        renderItem={renderFood}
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
  summaryCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: COLORS.surface,
  },
  caloriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
  },
  caloriesLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  caloriesValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 4,
  },
  circleDivider: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceLight,
  },
  mainProgress: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surfaceLight,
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
  foodCard: {
    backgroundColor: COLORS.surface,
    marginBottom: 12,
  },
  foodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  foodDetails: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  macrosRow: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 12,
  },
  macroText: {
    fontSize: 12,
    fontWeight: '500',
  },
  addButton: {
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
