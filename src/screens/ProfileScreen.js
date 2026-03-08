import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { userProfile } from '../data/mockData';

export default function ProfileScreen({ navigation }) {
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <FontAwesome name="user" size={36} color={Colors.accent} />
            </View>
          </View>
          <Text style={styles.userName}>{userProfile.name}</Text>
          <Text style={styles.userEmail}>{userProfile.email}</Text>
          <Text style={styles.memberSince}>Member since {userProfile.memberSince}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <FontAwesome name="fire" size={22} color={Colors.streakOrange} />
            <Text style={styles.statNumber}>{userProfile.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <FontAwesome name="clock-o" size={22} color={Colors.accent} />
            <Text style={styles.statNumber}>{Math.floor(userProfile.totalMinutes / 60)}h</Text>
            <Text style={styles.statLabel}>Total Time</Text>
          </View>
          <View style={styles.statCard}>
            <FontAwesome name="check-circle" size={22} color={Colors.success} />
            <Text style={styles.statNumber}>{userProfile.sessionsCompleted}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
        </View>

        {/* Premium Banner */}
        {!userProfile.isPremium && (
          <TouchableOpacity style={styles.premiumCard} activeOpacity={0.85}>
            <View style={styles.premiumHeader}>
              <FontAwesome name="diamond" size={24} color={Colors.premiumGold} />
              <View style={styles.premiumInfo}>
                <Text style={styles.premiumTitle}>Calm Premium</Text>
                <Text style={styles.premiumSubtitle}>Unlock all content</Text>
              </View>
            </View>
            <View style={styles.premiumFeatures}>
              {[
                'Unlimited meditations & sleep stories',
                'All music & soundscapes',
                'Offline downloads',
                'New content daily',
              ].map((feature, i) => (
                <View key={i} style={styles.featureRow}>
                  <FontAwesome name="check" size={13} color={Colors.premiumGold} />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
            <View style={styles.pricingRow}>
              <View>
                <Text style={styles.priceText}>$69.99 / year</Text>
                <Text style={styles.priceSubtext}>7-day free trial</Text>
              </View>
              <TouchableOpacity style={styles.subscribeBtnContainer}>
                <Text style={styles.subscribeBtn}>Start Free Trial</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}

        {/* Goals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Goals</Text>
          <View style={styles.goalsContainer}>
            {userProfile.goals.map((goal, i) => (
              <View key={i} style={styles.goalChip}>
                <FontAwesome name="bullseye" size={13} color={Colors.accent} />
                <Text style={styles.goalText}>{goal}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addGoalChip}>
              <FontAwesome name="plus" size={13} color={Colors.textMuted} />
              <Text style={styles.addGoalText}>Add Goal</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <FontAwesome name="bell" size={18} color={Colors.accent} />
                <Text style={styles.settingLabel}>Daily Reminders</Text>
              </View>
              <Switch
                value={remindersEnabled}
                onValueChange={setRemindersEnabled}
                trackColor={{ false: Colors.card, true: Colors.accent + '40' }}
                thumbColor={remindersEnabled ? Colors.accent : Colors.textMuted}
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <FontAwesome name="moon-o" size={18} color={Colors.accent} />
                <Text style={styles.settingLabel}>Dark Mode</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: Colors.card, true: Colors.accent + '40' }}
                thumbColor={darkMode ? Colors.accent : Colors.textMuted}
              />
            </View>
            <View style={styles.divider} />
            {[
              { icon: 'download', label: 'Downloads', badge: '3' },
              { icon: 'history', label: 'History' },
              { icon: 'question-circle', label: 'Help & Support' },
              { icon: 'shield', label: 'Privacy Policy' },
              { icon: 'info-circle', label: 'About' },
            ].map((item, i) => (
              <React.Fragment key={i}>
                <TouchableOpacity style={styles.settingRow}>
                  <View style={styles.settingLeft}>
                    <FontAwesome name={item.icon} size={18} color={Colors.accent} />
                    <Text style={styles.settingLabel}>{item.label}</Text>
                  </View>
                  <View style={styles.settingRight}>
                    {item.badge && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.badge}</Text>
                      </View>
                    )}
                    <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
                  </View>
                </TouchableOpacity>
                {i < 4 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutBtn}>
          <FontAwesome name="sign-out" size={18} color={Colors.stress} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Calm App v1.0.0</Text>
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.accent + '40',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  memberSince: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 6,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 4,
    fontWeight: '600',
  },
  premiumCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 22,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.premiumGold + '30',
  },
  premiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  premiumInfo: {
    marginLeft: 14,
  },
  premiumTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.premiumGold,
  },
  premiumSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  premiumFeatures: {
    marginBottom: 18,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 10,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.backgroundLight,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  priceSubtext: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  subscribeBtnContainer: {
    backgroundColor: Colors.premiumGold,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  subscribeBtn: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.background,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  goalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  goalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  goalText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 8,
    fontWeight: '600',
  },
  addGoalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundLight,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.card,
    borderStyle: 'dashed',
  },
  addGoalText: {
    fontSize: 14,
    color: Colors.textMuted,
    marginLeft: 8,
  },
  settingsCard: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 6,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 15,
    color: Colors.textPrimary,
    marginLeft: 14,
    fontWeight: '500',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: Colors.accent,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 10,
  },
  badgeText: {
    fontSize: 11,
    color: Colors.background,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.backgroundLight,
    marginHorizontal: 16,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: Colors.card,
    marginBottom: 16,
  },
  signOutText: {
    fontSize: 15,
    color: Colors.stress,
    fontWeight: '600',
    marginLeft: 10,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textMuted,
  },
});
