/**
 * Home Screen
 * Landing page with mascot, coins display, and action buttons
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRewards } from '../context/RewardsContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../utils/theme';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { coins, badges, totalScans } = useRewards();

  // Animations
  const mascotAnim = useRef(new Animated.Value(0)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Mascot bounce
    Animated.loop(
      Animated.sequence([
        Animated.timing(mascotAnim, {
          toValue: -20,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(mascotAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Fade in content
    Animated.parallel([
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUp, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse start button
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient colors={COLORS.gradientDark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Decorative circles */}
        <View style={[styles.decorCircle, styles.decorCircle1]} />
        <View style={[styles.decorCircle, styles.decorCircle2]} />
        <View style={[styles.decorCircle, styles.decorCircle3]} />

        {/* Stats Bar */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>🪙</Text>
            <Text style={styles.statValue}>{coins}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>🏅</Text>
            <Text style={styles.statValue}>{badges.length}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>📷</Text>
            <Text style={styles.statValue}>{totalScans}</Text>
          </View>
        </View>

        {/* Mascot */}
        <Animated.View style={[styles.mascotContainer, { transform: [{ translateY: mascotAnim }] }]}>
          <Text style={styles.mascot}>🌿</Text>
          <Text style={styles.mascotSub}>🔍</Text>
        </Animated.View>

        {/* Title */}
        <Animated.View
          style={[
            styles.titleContainer,
            { opacity: fadeIn, transform: [{ translateY: slideUp }] },
          ]}
        >
          <Text style={styles.title}>Nature Explorer</Text>
          <Text style={styles.subtitle}>Point • Snap • Discover! 🌍</Text>
        </Animated.View>

        {/* Start Button */}
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => navigation.navigate('Camera')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={COLORS.gradientPrimary}
              style={styles.startButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.startButtonText}>📸 Start Exploring!</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Collection Button */}
        <TouchableOpacity
          style={styles.collectionButton}
          onPress={() => navigation.navigate('Collection')}
          activeOpacity={0.8}
        >
          <Text style={styles.collectionButtonText}>📖 My Discoveries</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>🌱 Sprout — Where Learning Grows</Text>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },

  // Decorative circles
  decorCircle: {
    position: 'absolute',
    borderRadius: RADIUS.full,
    opacity: 0.06,
  },
  decorCircle1: {
    width: 300,
    height: 300,
    backgroundColor: COLORS.primary,
    top: -50,
    right: -80,
  },
  decorCircle2: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.accent,
    bottom: 100,
    left: -60,
  },
  decorCircle3: {
    width: 150,
    height: 150,
    backgroundColor: COLORS.gold,
    top: height * 0.3,
    right: -40,
  },

  // Stats
  statsBar: {
    flexDirection: 'row',
    gap: SPACING.md,
    position: 'absolute',
    top: 60,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    gap: SPACING.xs,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statEmoji: {
    fontSize: 18,
  },
  statValue: {
    ...FONTS.subtitle,
    fontSize: 18,
    fontWeight: '700',
  },

  // Mascot
  mascotContainer: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  mascot: {
    fontSize: 100,
  },
  mascotSub: {
    fontSize: 40,
    marginTop: -20,
  },

  // Title
  titleContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    ...FONTS.title,
    fontSize: 36,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    ...FONTS.subtitle,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    fontSize: 18,
  },

  // Buttons
  startButton: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.button,
    marginBottom: SPACING.md,
  },
  startButtonGradient: {
    paddingHorizontal: SPACING.xl + 16,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  startButtonText: {
    ...FONTS.button,
    fontSize: 24,
    letterSpacing: 1,
  },
  collectionButton: {
    backgroundColor: COLORS.bgCard,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  collectionButtonText: {
    ...FONTS.button,
    fontSize: 18,
    color: COLORS.textSecondary,
  },

  // Footer
  footer: {
    ...FONTS.caption,
    position: 'absolute',
    bottom: 30,
    color: COLORS.textMuted,
  },
});
