import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { meditations, meditationCategories } from '../data/mockData';

const { width } = Dimensions.get('window');

export default function MeditateScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? meditations
      : meditations.filter((m) => m.category === activeCategory);

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        activeCategory === item.id && { backgroundColor: item.color || Colors.accent },
      ]}
      onPress={() => setActiveCategory(item.id)}
    >
      <Text
        style={[
          styles.categoryChipText,
          activeCategory === item.id && { color: '#fff' },
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Meditate</Text>
        <Text style={styles.subtitle}>Find peace in any moment</Text>
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        data={meditationCategories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      />

      {/* Meditation Grid */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gridContainer}>
        {filtered.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.meditationCard}
            onPress={() => navigation.navigate('Player', { item, type: 'meditation' })}
            activeOpacity={0.8}
          >
            <View style={[styles.cardIconContainer, { backgroundColor: item.color + '25' }]}>
              <FontAwesome name={item.icon} size={24} color={item.color} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              <View style={styles.cardMeta}>
                <View style={styles.metaItem}>
                  <FontAwesome name="clock-o" size={12} color={Colors.textMuted} />
                  <Text style={styles.metaText}>{item.duration}</Text>
                </View>
                <View style={styles.metaItem}>
                  <FontAwesome name="headphones" size={12} color={Colors.textMuted} />
                  <Text style={styles.metaText}>{item.sessions} sessions</Text>
                </View>
              </View>
            </View>
            <View style={styles.cardPlayBtn}>
              <FontAwesome name="play" size={12} color={Colors.accent} />
            </View>
          </TouchableOpacity>
        ))}

        {/* Recommended Section */}
        <View style={styles.recommendedSection}>
          <Text style={styles.recommendedTitle}>Recommended for You</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {meditations.slice(3, 7).map((item) => (
              <TouchableOpacity
                key={item.id + '-rec'}
                style={styles.recommendedCard}
                onPress={() => navigation.navigate('Player', { item, type: 'meditation' })}
                activeOpacity={0.85}
              >
                <View style={[styles.recommendedInner, { backgroundColor: item.color + '30' }]}>
                  <FontAwesome name={item.icon} size={26} color={item.color} />
                  <Text style={styles.recommendedCardTitle}>{item.title}</Text>
                  <Text style={styles.recommendedCardDuration}>{item.duration}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.card,
    marginRight: 10,
  },
  categoryChipText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  gridContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  meditationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: 14,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  cardMeta: {
    flexDirection: 'row',
    marginTop: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 14,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textMuted,
    marginLeft: 4,
  },
  cardPlayBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recommendedSection: {
    marginTop: 20,
  },
  recommendedTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  recommendedCard: {
    marginRight: 14,
    width: width * 0.36,
  },
  recommendedInner: {
    borderRadius: 16,
    padding: 18,
    height: 140,
    justifyContent: 'space-between',
  },
  recommendedCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  recommendedCardDuration: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});
