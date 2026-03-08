import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { dailyCalm, meditations, sleepStories } from '../data/mockData';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Evening</Text>
            <Text style={styles.headerSubtitle}>What would you like to do?</Text>
          </View>
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => navigation.navigate('Profile')}
          >
            <FontAwesome name="user-circle" size={32} color={Colors.accent} />
          </TouchableOpacity>
        </View>

        {/* Streak Banner */}
        <View style={styles.streakBanner}>
          <View style={styles.streakLeft}>
            <FontAwesome name="fire" size={28} color={Colors.streakOrange} />
            <View style={styles.streakInfo}>
              <Text style={styles.streakNumber}>{dailyCalm.streak} Day Streak</Text>
              <Text style={styles.streakSubtext}>Keep it going!</Text>
            </View>
          </View>
          <View style={styles.streakBadge}>
            <FontAwesome name="trophy" size={16} color={Colors.premiumGold} />
          </View>
        </View>

        {/* Daily Calm Card */}
        <TouchableOpacity
          style={styles.dailyCalmCard}
          onPress={() => navigation.navigate('Player', { item: dailyCalm, type: 'meditation' })}
          activeOpacity={0.85}
        >
          <View style={styles.dailyCalmGradient}>
            <View style={styles.dailyCalmOverlay}>
              <View style={styles.dailyCalmBadge}>
                <Text style={styles.dailyCalmBadgeText}>TODAY</Text>
              </View>
              <Text style={styles.dailyCalmTitle}>{dailyCalm.title}</Text>
              <Text style={styles.dailyCalmSubtitle}>{dailyCalm.subtitle}</Text>
              <Text style={styles.dailyCalmDescription} numberOfLines={2}>
                {dailyCalm.description}
              </Text>
              <View style={styles.dailyCalmMeta}>
                <View style={styles.dailyCalmDuration}>
                  <FontAwesome name="clock-o" size={14} color={Colors.accent} />
                  <Text style={styles.dailyCalmDurationText}>{dailyCalm.duration}</Text>
                </View>
                <TouchableOpacity style={styles.playButton}>
                  <FontAwesome name="play" size={18} color={Colors.background} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          {[
            { icon: 'leaf', label: 'Meditate', screen: 'Meditate', color: Colors.focus },
            { icon: 'moon-o', label: 'Sleep', screen: 'Sleep', color: Colors.sleep },
            { icon: 'volume-up', label: 'Sounds', screen: 'Sounds', color: Colors.beginner },
            { icon: 'music', label: 'Music', screen: 'Music', color: Colors.stress },
          ].map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickActionItem}
              onPress={() => navigation.navigate(action.screen)}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
                <FontAwesome name={action.icon} size={22} color={action.color} />
              </View>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Featured Meditations */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Meditate')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {meditations.slice(0, 4).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.featuredCard}
              onPress={() => navigation.navigate('Player', { item, type: 'meditation' })}
              activeOpacity={0.85}
            >
              <View style={[styles.featuredCardInner, { backgroundColor: item.color + '30' }]}>
                <FontAwesome name={item.icon} size={28} color={item.color} />
                <Text style={styles.featuredTitle}>{item.title}</Text>
                <Text style={styles.featuredSubtitle}>{item.subtitle}</Text>
                <View style={styles.featuredMeta}>
                  <FontAwesome name="clock-o" size={11} color={Colors.textMuted} />
                  <Text style={styles.featuredDuration}>{item.duration}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sleep Stories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sleep Stories</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Sleep')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {sleepStories.slice(0, 4).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.sleepStoryCard}
              onPress={() => navigation.navigate('Player', { item, type: 'sleep' })}
              activeOpacity={0.85}
            >
              <View style={[styles.sleepStoryInner, { backgroundColor: item.color + '50' }]}>
                <FontAwesome name={item.icon} size={32} color="#fff" />
                <Text style={styles.sleepStoryTitle}>{item.title}</Text>
                <Text style={styles.sleepStoryNarrator}>{item.narrator}</Text>
                <Text style={styles.sleepStoryDuration}>{item.duration}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Premium Banner */}
        <TouchableOpacity
          style={styles.premiumBanner}
          onPress={() => navigation.navigate('Profile')}
          activeOpacity={0.85}
        >
          <View style={styles.premiumInner}>
            <FontAwesome name="diamond" size={24} color={Colors.premiumGold} />
            <View style={styles.premiumText}>
              <Text style={styles.premiumTitle}>Unlock Calm Premium</Text>
              <Text style={styles.premiumSubtitle}>Get access to all content & features</Text>
            </View>
            <FontAwesome name="chevron-right" size={16} color={Colors.premiumGold} />
          </View>
        </TouchableOpacity>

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
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  profileBtn: {
    padding: 4,
  },
  streakBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  streakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakInfo: {
    marginLeft: 12,
  },
  streakNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.streakOrange,
  },
  streakSubtext: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  streakBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.premiumGold + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dailyCalmCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
  },
  dailyCalmGradient: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 20,
  },
  dailyCalmOverlay: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  dailyCalmBadge: {
    backgroundColor: Colors.accent + '30',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  dailyCalmBadgeText: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  dailyCalmTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  dailyCalmSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  dailyCalmDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  dailyCalmMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dailyCalmDuration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dailyCalmDurationText: {
    color: Colors.accent,
    fontSize: 14,
    marginLeft: 6,
    fontWeight: '600',
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 3,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  quickActionItem: {
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.accent,
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingLeft: 20,
    paddingRight: 8,
    marginBottom: 28,
  },
  featuredCard: {
    marginRight: 14,
    width: width * 0.38,
  },
  featuredCardInner: {
    borderRadius: 16,
    padding: 18,
    height: 160,
    justifyContent: 'space-between',
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 10,
  },
  featuredSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredDuration: {
    fontSize: 11,
    color: Colors.textMuted,
    marginLeft: 4,
  },
  sleepStoryCard: {
    marginRight: 14,
    width: width * 0.42,
  },
  sleepStoryInner: {
    borderRadius: 16,
    padding: 20,
    height: 180,
    justifyContent: 'flex-end',
  },
  sleepStoryTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 12,
  },
  sleepStoryNarrator: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  sleepStoryDuration: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  premiumBanner: {
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.premiumGold + '40',
  },
  premiumInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    backgroundColor: Colors.premiumGold + '10',
  },
  premiumText: {
    flex: 1,
    marginLeft: 14,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.premiumGold,
  },
  premiumSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
