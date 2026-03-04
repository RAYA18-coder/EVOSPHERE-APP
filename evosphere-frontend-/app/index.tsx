import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedView } from '../components/themed-view';
import { ThemedText } from '../components/themed-text';
import { Button } from '../components/Button';
import { useThemeColor } from '../hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';  // Changed from Icon to Ionicons

export default function IndexScreen() {
  const router = useRouter();
  const colors = useThemeColor();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const translateYAnim = useRef(new Animated.Value(50)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.out(Easing.exp),
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 20,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.5)),
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
        ])
      ),
    ]).start();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <ThemedView variant="background" style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: translateYAnim }],
          },
        ]}
      >
        <View style={styles.logoWrapper}>
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}
          >
            <Animated.View style={{ transform: [{ rotate }] }}>
              <Ionicons name="globe-outline" size={80} color="#FFFFFF" />  {/* Changed from Icon to Ionicons */}
            </Animated.View>
          </LinearGradient>
        </View>

        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <ThemedText variant="h1" style={styles.title}>
            EVOSPHERE
          </ThemedText>
        </Animated.View>

        <ThemedText variant="body1" color="textSecondary" style={styles.subtitle}>
          The Next-Gen Insight Engine
        </ThemedText>

        <View style={styles.featuresContainer}>
          {[
            { icon: 'bulb-outline', text: 'Smart Insights' },
            { icon: 'shield-checkmark-outline', text: 'Secure & Private' },
            { icon: 'flash-outline', text: 'Real-time Updates' },
          ].map((feature, index) => (
            <Animated.View 
              key={index}
              style={[
                styles.featureItem,
                {
                  opacity: fadeAnim,
                  transform: [{
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20 * (index + 1), 0],
                    }),
                  }],
                },
              ]}
            >
              <Ionicons name={feature.icon} size={20} color={colors.primary} />  {/* Changed from Icon to Ionicons */}
              <ThemedText variant="caption" color="textSecondary" style={styles.featureText}>
                {feature.text}
              </ThemedText>
            </Animated.View>
          ))}
        </View>
      </Animated.View>

      <Animated.View 
        style={[
          styles.buttonContainer,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0],
              }),
            }],
          },
        ]}
      >
        <Button
          title="Get Started"
          size="large"
          variant="gradient"
          onPress={() => router.push('/onboarding')}
        />
        <Button
          title="I already have an account"
          variant="ghost"
          onPress={() => router.push('/login')}
        />
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoWrapper: {
    marginBottom: 24,
  },
  logoGradient: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8A3FFC',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 40,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 20,
  },
  featureItem: {
    alignItems: 'center',
    gap: 4,
  },
  featureText: {
    marginTop: 4,
  },
  buttonContainer: {
    gap: 12,
    width: '100%',
  },
});