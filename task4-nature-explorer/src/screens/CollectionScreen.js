/**
 * Collection Screen
 * Shows all discovered nature objects, earned badges, and stats
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRewards } from '../context/RewardsContext';
import { getBadgesWithProgress } from '../utils/identifier';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../utils/theme';

const { width } = Dimensions.get('window');

export default function CollectionScreen({ navigation }) {
  const { coins, badges, discoveries, totalScans } = useRewards();
  const allBadges = getBadgesWithProgress(discoveries);

  return (
    <LinearGradient colors={COLORS.gradientDark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>📖 My Discoveries</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🪙</Text>
              <Text style={styles.statValue}>{coins}</Text>
              <Text style={styles.statLabel}>Coins</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>📷</Text>
              <Text style={styles.statValue}>{totalScans}</Text>
              <Text style={styles.statLabel}>Scans</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🏅</Text>
              <Text style={styles.statValue}>{badges.length}</Text>
              <Text style={styles.statLabel}>Badges</Text>
            </View>
          </View>

          {/* Badges Section */}
          <Text style={styles.sectionTitle}>🏅 Badges</Text>
          <View style={styles.badgesGrid}>
            {allBadges.map((badge) => (
              <View
                key={badge.id}
                style={[
                  styles.badgeCard,
                  !badge.earned && styles.badgeCardLocked,
                ]}
              >
                <Text style={[styles.badgeEmoji, !badge.earned && styles.badgeEmojiLocked]}>
                  {badge.emoji}
                </Text>
                <Text style={styles.badgeName}>{badge.name}</Text>
                <Text style={styles.badgeProgress}>
                  {badge.earned ? '✅ Earned!' : `${badge.progress}/${badge.requirement}`}
                </Text>
              </View>
            ))}
          </View>

          {/* Discoveries Section */}
          <Text style={styles.sectionTitle}>🌿 Discovered Objects</Text>
          {discoveries.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={{ fontSize: 60 }}>🔍</Text>
              <Text style={styles.emptyText}>No discoveries yet!</Text>
              <Text style={styles.emptySubtext}>
                Go explore nature and take photos!
              </Text>
            </View>
          ) : (
            <View style={styles.discoveriesGrid}>
              {discoveries.map((item, index) => (
                <View key={index} style={styles.discoveryCard}>
                  <Text style={styles.discoveryEmoji}>{item.emoji}</Text>
                  <Text style={styles.discoveryName}>{item.name}</Text>
                  <Text style={styles.discoveryCoins}>🪙 {item.coins}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Spacer */}
          <View style={{ height: 40 }} />
        </ScrollView>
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
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    paddingTop: SPACING.md,
  },
  backButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  backButtonText: {
    ...FONTS.subtitle,
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  headerTitle: {
    ...FONTS.subtitle,
    fontSize: 22,
    fontWeight: '700',
  },

  // Scroll
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: SPACING.xs,
  },
  statValue: {
    ...FONTS.score,
    fontSize: 24,
  },
  statLabel: {
    ...FONTS.caption,
    fontSize: 12,
  },

  // Section
  sectionTitle: {
    ...FONTS.subtitle,
    fontSize: 20,
    marginBottom: SPACING.md,
    marginTop: SPACING.sm,
  },

  // Badges
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  badgeCard: {
    width: (width - 48 - 16) / 3,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  badgeCardLocked: {
    opacity: 0.5,
  },
  badgeEmoji: {
    fontSize: 32,
    marginBottom: SPACING.xs,
  },
  badgeEmojiLocked: {
    opacity: 0.4,
  },
  badgeName: {
    ...FONTS.caption,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  badgeProgress: {
    ...FONTS.caption,
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
  },

  // Discoveries
  discoveriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  discoveryCard: {
    width: (width - 48 - 8) / 2,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  discoveryEmoji: {
    fontSize: 40,
    marginBottom: SPACING.xs,
  },
  discoveryName: {
    ...FONTS.subtitle,
    fontSize: 16,
  },
  discoveryCoins: {
    ...FONTS.caption,
    color: COLORS.gold,
    marginTop: SPACING.xs,
  },

  // Empty state
  emptyState: {
    alignItems: 'center',
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  emptyText: {
    ...FONTS.subtitle,
    fontSize: 20,
  },
  emptySubtext: {
    ...FONTS.caption,
    textAlign: 'center',
  },
});
