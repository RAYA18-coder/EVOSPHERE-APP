import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '../components/themed-view';
import { ThemedText } from '../components/themed-text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useThemeColor } from '../hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const router = useRouter();
  const colors = useThemeColor();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // Get your computer's IP address - CHANGE THIS TO YOUR ACTUAL IP
  const API_URL = 'http://192.168.1.4:5000'; // Your IP is correct here

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    
    setLoading(true);
    
    try {
      console.log('Attempting login with:', { email, password }); // Debug log
      
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      console.log('Login response:', data); // Debug log
      
      if (response.ok) {
        // Store token and user data
        await AsyncStorage.setItem('token', data.token);
        await AsyncStorage.setItem('user', JSON.stringify(data.user));
        await AsyncStorage.setItem('userLoggedIn', 'true');
        
        // Check if user has completed onboarding
        if (data.user.profile && Object.keys(data.user.profile).length > 0) {
          // User has profile, go to home - FIXED PATH
          router.replace('./(tabs)/home');
        } else {
          // New user, go to onboarding
          router.replace('/onboarding');
        }
      } else {
        // Show error message from backend
        Alert.alert('Login Failed', data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert(
        'Connection Error', 
        `Unable to connect to server at ${API_URL}. Please check:\n• Backend is running (npm run dev)\n• Your IP address is correct\n• Phone and computer are on same WiFi`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email first');
      return;
    }
    
    Alert.alert(
      'Reset Password',
      `A password reset link will be sent to ${email}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send', 
          onPress: async () => {
            try {
              const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
              });
              
              const data = await response.json();
              
              if (response.ok) {
                Alert.alert('Success', 'Password reset link sent to your email');
              } else {
                Alert.alert('Error', data.message || 'Failed to send reset link');
              }
            } catch (error) {
              Alert.alert('Error', 'Network error. Please try again.');
            }
          }
        }
      ]
    );
  };

  // Google Sign-In handler with proper message
  const handleGoogleSignIn = () => {
    Alert.alert(
      'Google Sign-In',
      'Google Sign-In is coming soon! For now, please use email and password.',
      [
        { text: 'OK', style: 'default' },
        { 
          text: 'Use Test Account', 
          onPress: () => {
            setEmail('test@example.com');
            setPassword('password123');
            handleLogin();
          }
        }
      ]
    );
  };

  // Apple Sign-In handler
  const handleAppleSignIn = () => {
    Alert.alert(
      'Apple Sign-In',
      'Apple Sign-In is coming soon! Please use email and password for now.'
    );
  };

  // Test login function
  const handleTestLogin = () => {
    setEmail('test@example.com');
    setPassword('password123');
    // Small delay to ensure state updates
    setTimeout(() => {
      handleLogin();
    }, 100);
  };

  return (
    <ThemedView variant="background" style={styles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.header}>
        <ThemedText variant="h2">Welcome Back</ThemedText>
        <ThemedText variant="body1" color="textSecondary" style={styles.subtitle}>
          Sign in to continue your journey
        </ThemedText>
      </View>

      <View style={styles.form}>
        <Input
          label="Email"
          placeholder="Enter your email"
          leftIcon="mail-outline"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Input
          label="Password"
          placeholder="Enter your password"
          leftIcon="lock-closed-outline"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secure
        />

        <TouchableOpacity 
          style={styles.forgotPassword}
          onPress={handleForgotPassword}
        >
          <ThemedText color="primary" variant="body2">
            Forgot Password?
          </ThemedText>
        </TouchableOpacity>

        <Button
          title="Sign In"
          onPress={handleLogin}
          loading={loading}
          style={styles.loginButton}
        />

        {/* Test button - helpful for development */}
        {__DEV__ && (
          <TouchableOpacity onPress={handleTestLogin} style={styles.testButton}>
            <ThemedText color="textSecondary" variant="caption">
              Use Test Account (test@example.com / password123)
            </ThemedText>
          </TouchableOpacity>
        )}

        <View style={styles.divider}>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          <ThemedText variant="caption" color="textTertiary" style={styles.dividerText}>
            OR
          </ThemedText>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        </View>

        <View style={styles.socialButtons}>
          <TouchableOpacity
            style={[styles.socialButton, { borderColor: colors.border }]}
            onPress={handleGoogleSignIn}  // FIXED: Using the new handler
          >
            <Ionicons name="logo-google" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.socialButton, { borderColor: colors.border }]}
            onPress={handleAppleSignIn}  // FIXED: Using the new handler
          >
            <Ionicons name="logo-apple" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <ThemedText variant="body2" color="textSecondary">
          Don't have an account?{' '}
        </ThemedText>
        <TouchableOpacity onPress={() => router.push('/signup')}>
          <ThemedText color="primary" variant="body2">
            Sign Up
          </ThemedText>
        </TouchableOpacity>
      </View>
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
    marginBottom: 32,
  },
  subtitle: {
    marginTop: 8,
  },
  form: {
    flex: 1,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  loginButton: {
    marginBottom: 16,
  },
  testButton: {
    alignItems: 'center',
    marginBottom: 24,
    padding: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 20,
  },
});