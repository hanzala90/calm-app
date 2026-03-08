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
import { musicTracks, musicCategories } from '../data/mockData';

const { width } = Dimensions.get('window');

export default function MusicScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? musicTracks
      : musicTracks.filter((t) => t.category === activeCategory);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Music</Text>
        <Text style={styles.subtitle}>Ambient & focus tracks</Text>
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        data={musicCategories}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              activeCategory === item.id && { backgroundColor: Colors.accent },
            ]}
            onPress={() => setActiveCategory(item.id)}
          >
            <Text
              style={[
                styles.categoryChipText,
                activeCategory === item.id && { color: Colors.background },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Now Playing Banner (placeholder) */}
        <View style={styles.nowPlayingBanner}>
          <View style={styles.nowPlayingLeft}>
            <View style={styles.nowPlayingIcon}>
              <FontAwesome name="music" size={18} color={Colors.accent} />
            </View>
            <View>
              <Text style={styles.nowPlayingTitle}>Not Playing</Text>
              <Text style={styles.nowPlayingSubtitle}>Choose a track to begin</Text>
            </View>
          </View>
        </View>

        {/* Track List */}
        {filtered.map((track, index) => (
          <TouchableOpacity
            key={track.id}
            style={styles.trackCard}
            onPress={() => navigation.navigate('Player', { item: track, type: 'music' })}
            activeOpacity={0.8}
          >
            <View style={[styles.trackNumber]}>
              <Text style={styles.trackNumberText}>{String(index + 1).padStart(2, '0')}</Text>
            </View>
            <View style={[styles.trackIcon, { backgroundColor: track.color + '30' }]}>
              <FontAwesome name="music" size={18} color={track.color} />
            </View>
            <View style={styles.trackInfo}>
              <Text style={styles.trackTitle}>{track.title}</Text>
              <Text style={styles.trackArtist}>{track.artist}</Text>
            </View>
            <View style={styles.trackMeta}>
              <Text style={styles.trackDuration}>{track.duration}</Text>
              <Text style={styles.trackCategory}>{track.category}</Text>
            </View>
            <TouchableOpacity style={styles.trackPlayBtn}>
              <FontAwesome name="play" size={11} color={Colors.accent} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {/* Info Card */}
        <View style={styles.infoCard}>
          <FontAwesome name="info-circle" size={18} color={Colors.accent} />
          <Text style={styles.infoText}>
            Music tracks loop continuously for the set duration. Perfect for focus sessions, yoga, or sleep.
          </Text>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  nowPlayingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  nowPlayingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nowPlayingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  nowPlayingTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  nowPlayingSubtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  trackNumber: {
    width: 28,
    alignItems: 'center',
  },
  trackNumberText: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  trackIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  trackArtist: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  trackMeta: {
    alignItems: 'flex-end',
    marginRight: 10,
  },
  trackDuration: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  trackCategory: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  trackPlayBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginTop: 10,
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
});
