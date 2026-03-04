import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '../components/themed-view';
import { ThemedText } from '../components/themed-text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useThemeColor } from '../hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SignupScreen() {
  const router = useRouter();
  const colors = useThemeColor();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const API_URL = 'http://192.168.1.4:5000';

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName) newErrors.fullName = 'Full name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      setErrors({});
    }
  };

  const handleSignup = async () => {
    if (!validateStep2()) return;
    
    setLoading(true);
    
    try {
      // Store user data in AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify({ 
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        profile: {} 
      }));
      await AsyncStorage.setItem('userLoggedIn', 'true');
      await AsyncStorage.setItem('onboardingCompleted', 'false');
      
      // Navigate to onboarding - NOT step 3
      router.replace('/onboarding');
      
    } catch (error) {
      Alert.alert('Error', 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <>
      <Input
        label="Full Name"
        placeholder="Enter your full name"
        leftIcon="person-outline"
        value={formData.fullName}
        onChangeText={(text) => setFormData({ ...formData, fullName: text })}
        error={errors.fullName}
      />
      <Input
        label="Email"
        placeholder="Enter your email"
        leftIcon="mail-outline"
        value={formData.email}
        onChangeText={(text) => setFormData({ ...formData, email: text })}
        error={errors.email}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Input
        label="Phone Number"
        placeholder="Enter 10-digit mobile number"
        leftIcon="call-outline"
        value={formData.phone}
        onChangeText={(text) => setFormData({ ...formData, phone: text })}
        error={errors.phone}
        keyboardType="phone-pad"
        maxLength={10}
      />
    </>
  );

  const renderStep2 = () => (
    <>
      <Input
        label="Password"
        placeholder="Create a password"
        leftIcon="lock-closed-outline"
        value={formData.password}
        onChangeText={(text) => setFormData({ ...formData, password: text })}
        error={errors.password}
        secure
      />
      <Input
        label="Confirm Password"
        placeholder="Re-enter your password"
        leftIcon="lock-closed-outline"
        value={formData.confirmPassword}
        onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
        error={errors.confirmPassword}
        secure
      />
    </>
  );

  return (
    <ThemedView variant="background" style={styles.container}>
      <TouchableOpacity
        onPress={() => step > 1 ? setStep(step - 1) : router.back()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.header}>
        <ThemedText variant="h2">Create Account</ThemedText>
        <ThemedText variant="body1" color="textSecondary" style={styles.subtitle}>
          Step {step} of 2
        </ThemedText>
      </View>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${(step / 2) * 100}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>

      <ScrollView style={styles.form}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}

        {step === 1 ? (
          <Button
            title="Continue"
            onPress={handleNext}
            style={styles.button}
          />
        ) : (
          <Button
            title="Create Account"
            onPress={handleSignup}
            loading={loading}
            style={styles.button}
          />
        )}

        {step === 1 && (
          <View style={styles.footer}>
            <ThemedText variant="body2" color="textSecondary">
              Already have an account?{' '}
            </ThemedText>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <ThemedText color="primary" variant="body2">
                Sign In
              </ThemedText>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  backButton: {
    marginTop: 8,
    marginBottom: 24,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 24,
  },
  subtitle: {
    marginTop: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginBottom: 32,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  form: {
    flex: 1,
  },
  button: {
    marginTop: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
});