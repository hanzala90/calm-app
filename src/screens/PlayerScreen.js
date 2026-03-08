import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

export default function PlayerScreen({ route, navigation }) {
  const { item, type } = route.params;
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      // Simulate progress
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.002;
        });
      }, 100);

      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const getTypeLabel = () => {
    switch (type) {
      case 'meditation':
        return 'MEDITATION';
      case 'sleep':
        return 'SLEEP STORY';
      case 'music':
        return 'MUSIC';
      default:
        return 'PLAYING';
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case 'meditation':
        return Colors.accent;
      case 'sleep':
        return Colors.sleep;
      case 'music':
        return Colors.stress;
      default:
        return Colors.accent;
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'meditation':
        return 'leaf';
      case 'sleep':
        return 'moon-o';
      case 'music':
        return 'music';
      default:
        return 'play';
    }
  };

  const formatTime = (ratio) => {
    // Parse duration from item
    const durationParts = item.duration.match(/(\d+)/);
    const totalMinutes = durationParts ? parseInt(durationParts[1]) : 10;
    const totalSeconds = totalMinutes * 60;
    const currentSeconds = Math.floor(ratio * totalSeconds);
    const mins = Math.floor(currentSeconds / 60);
    const secs = currentSeconds % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  };

  const typeColor = getTypeColor();

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Background gradient effect */}
      <View style={[styles.bgGlow, { backgroundColor: typeColor + '15' }]} />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <FontAwesome name="chevron-down" size={20} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.typeBadge}>
          <Text style={[styles.typeLabel, { color: typeColor }]}>{getTypeLabel()}</Text>
        </View>
        <TouchableOpacity
          style={styles.moreBtn}
          onPress={() => setIsFavorite(!isFavorite)}
        >
          <FontAwesome
            name={isFavorite ? 'heart' : 'heart-o'}
            size={20}
            color={isFavorite ? '#E87AA8' : Colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {/* Center Content */}
      <View style={styles.centerContent}>
        {/* Animated Circle */}
        <Animated.View
          style={[
            styles.playerCircle,
            {
              backgroundColor: typeColor + '15',
              borderColor: typeColor + '40',
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <View style={[styles.innerCircle, { backgroundColor: typeColor + '25' }]}>
            <FontAwesome name={getIcon()} size={44} color={typeColor} />
          </View>
        </Animated.View>

        {/* Track Info */}
        <Text style={styles.trackTitle}>{item.title}</Text>
        <Text style={styles.trackSubtitle}>
          {item.narrator || item.artist || item.subtitle || item.category}
        </Text>
        {item.description && (
          <Text style={styles.trackDescription} numberOfLines={2}>
            {item.description}
          </Text>
        )}
      </View>

      {/* Player Controls */}
      <View style={styles.playerControls}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%`, backgroundColor: typeColor },
              ]}
            />
            <View
              style={[
                styles.progressThumb,
                { left: `${progress * 100}%`, backgroundColor: typeColor },
              ]}
            />
          </View>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTime(progress)}</Text>
            <Text style={styles.timeText}>{item.duration}</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlBtn}>
            <FontAwesome name="backward" size={22} color={Colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.controlBtn}
            onPress={() => setProgress(Math.max(0, progress - 0.05))}
          >
            <FontAwesome name="undo" size={20} color={Colors.textSecondary} />
            <Text style={styles.skipText}>15</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.playPauseBtn, { backgroundColor: typeColor }]}
            onPress={() => setIsPlaying(!isPlaying)}
          >
            <FontAwesome
              name={isPlaying ? 'pause' : 'play'}
              size={26}
              color={Colors.background}
              style={!isPlaying ? { marginLeft: 4 } : {}}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.controlBtn}
            onPress={() => setProgress(Math.min(1, progress + 0.05))}
          >
            <FontAwesome name="repeat" size={20} color={Colors.textSecondary} />
            <Text style={styles.skipText}>15</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlBtn}>
            <FontAwesome name="forward" size={22} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.bottomActionBtn}>
            <FontAwesome name="clock-o" size={18} color={Colors.textMuted} />
            <Text style={styles.bottomActionText}>Timer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomActionBtn}>
            <FontAwesome name="download" size={18} color={Colors.textMuted} />
            <Text style={styles.bottomActionText}>Download</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomActionBtn}>
            <FontAwesome name="share-alt" size={18} color={Colors.textMuted} />
            <Text style={styles.bottomActionText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  bgGlow: {
    position: 'absolute',
    top: -100,
    left: -100,
    right: -100,
    height: height * 0.5,
    borderRadius: 300,
    opacity: 0.5,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  typeLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  moreBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  playerCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 32,
  },
  innerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  trackSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  trackDescription: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  playerControls: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressTrack: {
    height: 4,
    backgroundColor: Colors.progressTrack,
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  progressThumb: {
    width: 14,
    height: 14,
    borderRadius: 7,
    position: 'absolute',
    top: -5,
    marginLeft: -7,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  timeText: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  controlBtn: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  skipText: {
    fontSize: 9,
    color: Colors.textMuted,
    marginTop: 2,
    fontWeight: '700',
  },
  playPauseBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  bottomActionBtn: {
    alignItems: 'center',
  },
  bottomActionText: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 6,
    fontWeight: '600',
  },
});
