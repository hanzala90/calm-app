import React, { useState } from 'react';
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
import { sleepSounds } from '../data/mockData';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2;

export default function SoundsScreen({ navigation }) {
  const [activeSound, setActiveSound] = useState(null);

  const toggleSound = (soundId) => {
    setActiveSound(activeSound === soundId ? null : soundId);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Sounds</Text>
        <Text style={styles.subtitle}>Soundscapes for relaxation & sleep</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Mix Info */}
        <View style={styles.mixBanner}>
          <FontAwesome name="sliders" size={18} color={Colors.accent} />
          <Text style={styles.mixText}>Tap a sound to preview. Mix and match for your perfect soundscape.</Text>
        </View>

        {/* Sound Grid */}
        <View style={styles.grid}>
          {sleepSounds.map((sound) => {
            const isActive = activeSound === sound.id;
            return (
              <TouchableOpacity
                key={sound.id}
                style={[styles.soundCard, isActive && styles.soundCardActive]}
                onPress={() => toggleSound(sound.id)}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.soundIconContainer,
                    { backgroundColor: sound.color + (isActive ? '50' : '25') },
                  ]}
                >
                  <FontAwesome
                    name={sound.icon}
                    size={30}
                    color={isActive ? '#fff' : sound.color}
                  />
                </View>
                <Text style={[styles.soundTitle, isActive && styles.soundTitleActive]}>
                  {sound.title}
                </Text>
                <Text style={styles.soundDescription}>{sound.description}</Text>
                {isActive && (
                  <View style={styles.playingIndicator}>
                    <View style={styles.playingBar} />
                    <View style={[styles.playingBar, { height: 14 }]} />
                    <View style={[styles.playingBar, { height: 8 }]} />
                    <View style={[styles.playingBar, { height: 16 }]} />
                    <View style={[styles.playingBar, { height: 10 }]} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Timer Section */}
        <View style={styles.timerSection}>
          <Text style={styles.timerTitle}>Sleep Timer</Text>
          <View style={styles.timerOptions}>
            {['15 min', '30 min', '45 min', '1 hr', '2 hr', 'Off'].map((t, i) => (
              <TouchableOpacity key={i} style={styles.timerChip}>
                <Text style={styles.timerChipText}>{t}</Text>
              </TouchableOpacity>
            ))}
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
    paddingTop: 16,
    paddingBottom: 20,
  },
  mixBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  mixText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  soundCard: {
    width: cardWidth,
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  soundCardActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.cardLight,
  },
  soundIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  soundTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  soundTitleActive: {
    color: Colors.accent,
  },
  soundDescription: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
  },
  playingIndicator: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 10,
    height: 18,
    gap: 3,
  },
  playingBar: {
    width: 3,
    height: 12,
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  timerSection: {
    marginTop: 20,
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 20,
  },
  timerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  timerOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timerChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.backgroundLight,
  },
  timerChipText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
