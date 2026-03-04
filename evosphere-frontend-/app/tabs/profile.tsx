import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '../../components/themed-view';
import { ThemedText } from '../../components/themed-text';
import { useThemeColor } from '../../hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useThemeColor();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      const profileStr = await AsyncStorage.getItem('userProfile');
      
      if (userStr) {
        setUser(JSON.parse(userStr));
      }
      if (profileStr) {
        setProfile(JSON.parse(profileStr));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              router.replace('/login');
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out. Please try again.');
            }
          }
        }
      ]
    );
  };

  const goBack = () => {
    router.replace('./(tabs)/home');
  };

  return (
    <ThemedView variant="background" style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <ThemedText variant="h4">Profile</ThemedText>
        {/* Fixed: Added empty ThemedText instead of empty View */}
        <ThemedText style={{ width: 24, opacity: 0 }}> </ThemedText>
      </View>

      <View style={styles.profileHeader}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <ThemedText color="background" variant="h2">
            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
          </ThemedText>
        </View>
        <ThemedText variant="h3" style={styles.name}>
          {user?.fullName || 'User'}
        </ThemedText>
        <ThemedText variant="body2" color="textSecondary">
          {profile?.profession || 'Student'}
        </ThemedText>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <ThemedText variant="h4" color="primary">12</ThemedText>
          <ThemedText variant="caption" color="textSecondary">Eligible Schemes</ThemedText>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <ThemedText variant="h4" color="primary">3</ThemedText>
          <ThemedText variant="caption" color="textSecondary">Applications</ThemedText>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <ThemedText variant="h4" color="primary">5</ThemedText>
          <ThemedText variant="caption" color="textSecondary">Saved</ThemedText>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText variant="h4" style={styles.sectionTitle}>Personal Information</ThemedText>
        
        <View style={styles.infoRow}>
          <View style={styles.infoLeft}>
            <Ionicons name="mail-outline" size={20} color={colors.textSecondary} />
            <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
              Email
            </ThemedText>
          </View>
          <ThemedText variant="body2">{user?.email || 'Not provided'}</ThemedText>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoLeft}>
            <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
            <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
              Phone
            </ThemedText>
          </View>
          <ThemedText variant="body2">{user?.phone || 'Not provided'}</ThemedText>
        </View>

        {profile?.age && (
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
              <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
                Age
              </ThemedText>
            </View>
            <ThemedText variant="body2">{profile.age}</ThemedText>
          </View>
        )}

        {profile?.gender && (
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
              <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
                Gender
              </ThemedText>
            </View>
            <ThemedText variant="body2">{profile.gender}</ThemedText>
          </View>
        )}

        {profile?.location && (
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
              <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
                Location
              </ThemedText>
            </View>
            <ThemedText variant="body2">{profile.location}</ThemedText>
          </View>
        )}

        {profile?.profession && (
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Ionicons name="briefcase-outline" size={20} color={colors.textSecondary} />
              <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
                Profession
              </ThemedText>
            </View>
            <ThemedText variant="body2">{profile.profession}</ThemedText>
          </View>
        )}

        {profile?.monthlyIncome && (
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Ionicons name="cash-outline" size={20} color={colors.textSecondary} />
              <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
                Monthly Income
              </ThemedText>
            </View>
            <ThemedText variant="body2">₹{profile.monthlyIncome}</ThemedText>
          </View>
        )}

        {profile?.category && (
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <Ionicons name="pricetag-outline" size={20} color={colors.textSecondary} />
              <ThemedText variant="body2" color="textSecondary" style={styles.infoLabel}>
                Category
              </ThemedText>
            </View>
            <ThemedText variant="body2">{profile.category}</ThemedText>
          </View>
        )}
      </View>

      <TouchableOpacity 
        style={[styles.signOutButton, { borderColor: colors.border }]}
        onPress={handleSignOut}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <ThemedText color="error" variant="body2">Sign Out</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    marginBottom: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  statCard: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    minWidth: 100,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoLabel: {
    marginLeft: 4,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 'auto',
    marginBottom: 20,
  },
});