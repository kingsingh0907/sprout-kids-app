/**
 * Result Screen
 * Displays AI identification result with celebration
 * Shows: name, emoji, fun fact, coins earned, badge unlocked
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  SafeAreaView,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useRewards } from '../context/RewardsContext';
import { identifyObject, checkBadges } from '../utils/identifier';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../utils/theme';

const { width } = Dimensions.get('window');

export default function ResultScreen({ route, navigation }) {
  const { imageUri } = route.params;
  const { addCoins, addBadge, addDiscovery, discoveries } = useRewards();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newBadge, setNewBadge] = useState(null);

  // Animations
  const fadeIn = useRef(new Animated.Value(0)).current;
  const scaleIn = useRef(new Animated.Value(0.3)).current;
  const slideUp = useRef(new Animated.Value(100)).current;
  const coinAnim = useRef(new Animated.Value(0)).current;
  const starRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    identify();
  }, []);

  const identify = async () => {
    try {
      const identified = await identifyObject(imageUri);
      setResult(identified);
      setLoading(false);

      // Add to rewards
      addCoins(identified.coins);
      addDiscovery(identified);

      // Check for new badges
      const allDiscoveries = [...discoveries, identified];
      const earnedBadges = checkBadges(allDiscoveries);
      const existingBadgeIds = discoveries.length > 0 ? checkBadges(discoveries).map((b) => b.id) : [];
      const newBadges = earnedBadges.filter((b) => !existingBadgeIds.includes(b.id));

      if (newBadges.length > 0) {
        const badge = newBadges[0];
        setNewBadge(badge);
        addBadge(badge);
      }

      // Play celebration haptic
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // Animate in
      Animated.parallel([
        Animated.spring(scaleIn, {
          toValue: 1,
          friction: 4,
          tension: 60,
          useNativeDriver: true,
        }),
        Animated.timing(fadeIn, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideUp, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();

      // Coin animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(coinAnim, {
            toValue: -10,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(coinAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Star rotation
      Animated.loop(
        Animated.timing(starRotate, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        })
      ).start();
    } catch (error) {
      console.warn('Identification error:', error);
      setLoading(false);
    }
  };

  const spinInterpolation = starRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  if (loading) {
    return (
      <LinearGradient colors={COLORS.gradientMagic} style={styles.container}>
        <SafeAreaView style={styles.loadingContainer}>
          <Animated.Text style={[styles.loadingEmoji, {
            transform: [{
              rotate: spinInterpolation,
            }],
          }]}>
            🔍
          </Animated.Text>
          <Text style={styles.loadingText}>Discovering...</Text>
          <Text style={styles.loadingSubtext}>Our nature expert is looking! 🌿</Text>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (!result) {
    return (
      <LinearGradient colors={COLORS.gradientDark} style={styles.container}>
        <SafeAreaView style={styles.loadingContainer}>
          <Text style={{ fontSize: 60 }}>😅</Text>
          <Text style={styles.loadingText}>Oops! Try again!</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.retryButtonText}>📸 Take Another Photo</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={COLORS.gradientMagic} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Sparkle decorations */}
        <Text style={[styles.sparkle, { top: '8%', left: '10%' }]}>✨</Text>
        <Text style={[styles.sparkle, { top: '12%', right: '15%' }]}>⭐</Text>
        <Text style={[styles.sparkle, { top: '25%', left: '5%' }]}>🌟</Text>
        <Text style={[styles.sparkle, { bottom: '30%', right: '8%' }]}>✨</Text>

        {/* Result Card */}
        <Animated.View
          style={[
            styles.resultCard,
            {
              opacity: fadeIn,
              transform: [{ scale: scaleIn }],
            },
          ]}
        >
          {/* Emoji */}
          <Text style={styles.resultEmoji}>{result.emoji}</Text>

          {/* Name */}
          <Text style={styles.resultName}>{result.name}</Text>

          {/* Category badge */}
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {result.category.charAt(0).toUpperCase() + result.category.slice(1)}
            </Text>
          </View>

          {/* Fun Fact */}
          <View style={styles.factCard}>
            <Text style={styles.factLabel}>💡 Fun Fact!</Text>
            <Text style={styles.factText}>{result.funFact}</Text>
          </View>

          {/* Confidence */}
          <Text style={styles.confidence}>
            🎯 {Math.round(result.confidence * 100)}% match
          </Text>
        </Animated.View>

        {/* Rewards Section */}
        <Animated.View
          style={[
            styles.rewardsSection,
            {
              opacity: fadeIn,
              transform: [{ translateY: slideUp }],
            },
          ]}
        >
          {/* Coins earned */}
          <Animated.View
            style={[
              styles.rewardItem,
              { transform: [{ translateY: coinAnim }] },
            ]}
          >
            <Text style={styles.rewardEmoji}>🪙</Text>
            <Text style={styles.rewardValue}>+{result.coins}</Text>
            <Text style={styles.rewardLabel}>Coins!</Text>
          </Animated.View>

          {/* Badge (if new) */}
          {newBadge && (
            <View style={styles.rewardItem}>
              <Text style={styles.rewardEmoji}>{newBadge.emoji}</Text>
              <Text style={styles.rewardValue}>NEW!</Text>
              <Text style={styles.rewardLabel}>{newBadge.name}</Text>
            </View>
          )}

          {/* Celebration */}
          <View style={styles.rewardItem}>
            <Text style={styles.rewardEmoji}>🎉</Text>
            <Text style={styles.rewardValue}>YAY!</Text>
            <Text style={styles.rewardLabel}>Great Job!</Text>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryAction}
            onPress={() => navigation.navigate('Camera')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={COLORS.gradientPrimary}
              style={styles.primaryActionGradient}
            >
              <Text style={styles.primaryActionText}>📸 Explore More!</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryAction}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryActionText}>🏠 Go Home</Text>
          </TouchableOpacity>
        </View>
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

  // Loading
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  loadingEmoji: {
    fontSize: 80,
  },
  loadingText: {
    ...FONTS.title,
    fontSize: 28,
  },
  loadingSubtext: {
    ...FONTS.subtitle,
    color: COLORS.textSecondary,
  },

  // Sparkles
  sparkle: {
    position: 'absolute',
    fontSize: 24,
    opacity: 0.6,
  },

  // Result card
  resultCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    width: width - 48,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    backdropFilter: 'blur(10px)',
  },
  resultEmoji: {
    fontSize: 80,
    marginBottom: SPACING.sm,
  },
  resultName: {
    ...FONTS.title,
    fontSize: 32,
    marginBottom: SPACING.xs,
  },
  categoryBadge: {
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  categoryText: {
    ...FONTS.caption,
    color: COLORS.primaryLight,
    fontWeight: '600',
    fontSize: 14,
  },
  factCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    width: '100%',
    marginBottom: SPACING.sm,
  },
  factLabel: {
    ...FONTS.subtitle,
    fontSize: 16,
    color: COLORS.gold,
    marginBottom: SPACING.xs,
  },
  factText: {
    ...FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  confidence: {
    ...FONTS.caption,
    color: COLORS.textMuted,
  },

  // Rewards
  rewardsSection: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  rewardItem: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  rewardEmoji: {
    fontSize: 36,
  },
  rewardValue: {
    ...FONTS.subtitle,
    color: COLORS.gold,
    fontWeight: '800',
    fontSize: 18,
  },
  rewardLabel: {
    ...FONTS.caption,
    fontSize: 12,
  },

  // Actions
  actions: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  primaryAction: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.button,
  },
  primaryActionGradient: {
    paddingHorizontal: SPACING.xl + 8,
    paddingVertical: SPACING.md,
  },
  primaryActionText: {
    ...FONTS.button,
    fontSize: 22,
  },
  secondaryAction: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
  },
  secondaryActionText: {
    ...FONTS.subtitle,
    color: COLORS.textSecondary,
    fontSize: 16,
  },

  // Retry
  retryButton: {
    backgroundColor: COLORS.bgCard,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.xl,
    marginTop: SPACING.md,
  },
  retryButtonText: {
    ...FONTS.button,
    fontSize: 18,
  },
});
