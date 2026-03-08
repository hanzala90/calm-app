import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { sleepStories } from '../data/mockData';

const { width } = Dimensions.get('window');
const cardWidth = (width - 52) / 2;

export default function SleepScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Sleep</Text>
        <Text style={styles.subtitle}>Drift off to dreamland</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Featured Sleep Story */}
        <TouchableOpacity
          style={styles.featuredCard}
          onPress={() =>
            navigation.navigate('Player', { item: sleepStories[0], type: 'sleep' })
          }
          activeOpacity={0.85}
        >
          <View style={[styles.featuredInner, { backgroundColor: sleepStories[0].color }]}>
            <View style={styles.featuredBadge}>
              <Text style={styles.featuredBadgeText}>FEATURED</Text>
            </View>
            <View style={styles.featuredBottom}>
              <View style={styles.featuredIcon}>
                <FontAwesome name={sleepStories[0].icon} size={40} color="rgba(255,255,255,0.8)" />
              </View>
              <Text style={styles.featuredTitle}>{sleepStories[0].title}</Text>
              <Text style={styles.featuredNarrator}>
                Narrated by {sleepStories[0].narrator}
              </Text>
              <Text style={styles.featuredDescription} numberOfLines={2}>
                {sleepStories[0].description}
              </Text>
              <View style={styles.featuredMeta}>
                <View style={styles.featuredDuration}>
                  <FontAwesome name="clock-o" size={13} color="rgba(255,255,255,0.7)" />
                  <Text style={styles.featuredDurationText}>{sleepStories[0].duration}</Text>
                </View>
                <View style={styles.playBtnSmall}>
                  <FontAwesome name="play" size={14} color={Colors.background} />
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* All Sleep Stories Grid */}
        <Text style={styles.sectionTitle}>All Stories</Text>
        <View style={styles.grid}>
          {sleepStories.slice(1).map((story) => (
            <TouchableOpacity
              key={story.id}
              style={styles.storyCard}
              onPress={() => navigation.navigate('Player', { item: story, type: 'sleep' })}
              activeOpacity={0.85}
            >
              <View style={[styles.storyInner, { backgroundColor: story.color + '80' }]}>
                <FontAwesome name={story.icon} size={28} color="rgba(255,255,255,0.7)" />
                <View style={styles.storyInfo}>
                  <Text style={styles.storyTitle}>{story.title}</Text>
                  <Text style={styles.storyNarrator}>{story.narrator}</Text>
                  <View style={styles.storyMeta}>
                    <FontAwesome name="clock-o" size={11} color={Colors.textMuted} />
                    <Text style={styles.storyDuration}>{story.duration}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <FontAwesome name="lightbulb-o" size={22} color={Colors.accent} />
          <View style={styles.tipsContent}>
            <Text style={styles.tipsTitle}>Sleep Tip</Text>
            <Text style={styles.tipsText}>
              Try listening to a sleep story 15 minutes before your desired bedtime for best results.
            </Text>
          </View>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  featuredCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 28,
  },
  featuredInner: {
    borderRadius: 20,
    padding: 24,
    minHeight: 240,
    justifyContent: 'space-between',
  },
  featuredBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  featuredBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  featuredBottom: {},
  featuredIcon: {
    marginBottom: 12,
  },
  featuredTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  featuredNarrator: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  featuredDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
    marginTop: 8,
  },
  featuredMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  featuredDuration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredDurationText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    marginLeft: 6,
  },
  playBtnSmall: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  storyCard: {
    width: cardWidth,
    marginBottom: 14,
    borderRadius: 16,
    overflow: 'hidden',
  },
  storyInner: {
    borderRadius: 16,
    padding: 18,
    height: 170,
    justifyContent: 'space-between',
  },
  storyInfo: {},
  storyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
  },
  storyNarrator: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 4,
  },
  storyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  storyDuration: {
    fontSize: 12,
    color: Colors.textMuted,
    marginLeft: 4,
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    marginTop: 10,
    alignItems: 'flex-start',
  },
  tipsContent: {
    flex: 1,
    marginLeft: 14,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  tipsText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
});
