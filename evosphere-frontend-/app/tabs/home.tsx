import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedView } from '../../components/themed-view';
import { ThemedText } from '../../components/themed-text';
import { useThemeColor } from '../../hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();
  const colors = useThemeColor();

  return (
    <ThemedView variant="background" style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <LinearGradient
              colors={colors.primaryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.greetingBadge}
            >
              <Ionicons name="sunny" size={14} color="#FFFFFF" />
              <ThemedText color="background" variant="caption">
                Good Morning!
              </ThemedText>
            </LinearGradient>
            <ThemedText variant="h3">Devansh 👋</ThemedText>
          </View>
          
          <TouchableOpacity onPress={() => router.push('/profile')}>
            <LinearGradient
              colors={colors.primaryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarGradient}
            >
              <View style={styles.avatar}>
                <ThemedText color="background" variant="body1">D</ThemedText>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TouchableOpacity style={[styles.searchBar, { backgroundColor: colors.surface }]}>
          <Ionicons name="search" size={20} color={colors.primary} />
          <ThemedText variant="body2" color="textTertiary">
            Search schemes, scholarships...
          </ThemedText>
        </TouchableOpacity>

        {/* Welcome Banner */}
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <View>
            <ThemedText color="background" variant="h4">Discover Your Benefits</ThemedText>
            <ThemedText color="background" variant="body2" style={styles.bannerText}>
              12 new schemes you might be eligible for
            </ThemedText>
            <TouchableOpacity style={styles.bannerButton}>
              <ThemedText color="background" variant="button">Explore Now →</ThemedText>
            </TouchableOpacity>
          </View>
          <Ionicons name="gift" size={60} color="rgba(255,255,255,0.3)" />
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <ThemedText variant="h4" style={styles.sectionTitle}>Your Dashboard</ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { label: 'Eligible', value: '12', icon: 'checkmark-circle', color: colors.success },
              { label: 'Applications', value: '3', icon: 'document-text', color: colors.primary },
              { label: 'Saved', value: '₹2.5L', icon: 'wallet', color: colors.warning },
            ].map((stat, index) => (
              <View key={index} style={[styles.statCard, { backgroundColor: colors.surface }]}>
                <Ionicons name={stat.icon} size={24} color={stat.color} />
                <ThemedText variant="h3" style={{ color: stat.color }}>{stat.value}</ThemedText>
                <ThemedText variant="caption" color="textSecondary">{stat.label}</ThemedText>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Featured Schemes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText variant="h4">Featured Opportunities</ThemedText>
            <TouchableOpacity>
              <ThemedText color="primary" variant="body2">View All</ThemedText>
            </TouchableOpacity>
          </View>

          {[1, 2, 3].map((item) => (
            <TouchableOpacity key={item} style={[styles.schemeCard, { backgroundColor: colors.card }]}>
              <View style={styles.schemeHeader}>
                <View style={[styles.schemeIcon, { backgroundColor: colors.primary + '20' }]}>
                  <Ionicons name="school" size={24} color={colors.primary} />
                </View>
                <View style={styles.schemeInfo}>
                  <ThemedText variant="body1">National Scholarship Portal</ThemedText>
                  <ThemedText variant="caption" color="textTertiary">Education • Dec 31, 2024</ThemedText>
                </View>
              </View>
              <View style={styles.schemeFooter}>
                <View style={styles.schemeStats}>
                  <Ionicons name="heart-outline" size={18} color={colors.textTertiary} />
                  <ThemedText variant="caption" color="textTertiary">234</ThemedText>
                  <Ionicons name="chatbubble-outline" size={18} color={colors.textTertiary} />
                  <ThemedText variant="caption" color="textTertiary">45</ThemedText>
                </View>
                <View style={styles.amountBadge}>
                  <Ionicons name="cash-outline" size={14} color={colors.primary} />
                  <ThemedText variant="caption" color="primary">₹50,000</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  greetingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
    gap: 4,
    alignSelf: 'flex-start',
  },
  avatarGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  banner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 20,
    borderRadius: 20,
  },
  bannerText: {
    marginVertical: 8,
    opacity: 0.9,
  },
  bannerButton: {
    alignSelf: 'flex-start',
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  statCard: {
    width: 120,
    padding: 16,
    borderRadius: 16,
    marginLeft: 20,
    alignItems: 'center',
    gap: 8,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  schemeCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  schemeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  schemeIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  schemeInfo: {
    flex: 1,
  },
  schemeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  schemeStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  amountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8A3FFC20',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
});