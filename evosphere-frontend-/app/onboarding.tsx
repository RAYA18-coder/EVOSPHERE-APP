import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '../components/themed-view';
import { ThemedText } from '../components/themed-text';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useThemeColor } from '../hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useThemeColor();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    location: '',
    profession: '',
    monthlyIncome: '',
    category: '',
    goals: [] as string[],
    problems: [] as string[],
  });

  const categories = ['Student', 'Farmer', 'Woman', 'Senior Citizen', 'Job Seeker', 'Entrepreneur', 'Other'];
  const goals = ['Loan', 'Scholarship', 'Training', 'Job', 'Startup Support', 'Housing', 'Healthcare'];
  const problems = ['Education', 'Job', 'Business', 'Finance', 'Health', 'Skills', 'Housing'];

  // Helper function to get text color without TypeScript errors
  const getTextColor = (isSelected: boolean): 'primary' | 'textSecondary' => {
    return isSelected ? 'primary' : 'textSecondary';
  };

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const user = await AsyncStorage.getItem('user');
    if (!user) {
      router.replace('/login');
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (isNaN(Number(formData.age)) || Number(formData.age) < 1 || Number(formData.age) > 120) {
      newErrors.age = 'Please enter a valid age';
    }
    
    if (!formData.gender) {
      newErrors.gender = 'Please select your gender';
    }
    
    if (!formData.location) {
      newErrors.location = 'Location is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.profession) {
      newErrors.profession = 'Profession is required';
    }
    
    if (!formData.monthlyIncome) {
      newErrors.monthlyIncome = 'Monthly income is required';
    } else if (isNaN(Number(formData.monthlyIncome)) || Number(formData.monthlyIncome) < 0) {
      newErrors.monthlyIncome = 'Please enter a valid income';
    }
    
    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.goals.length === 0) {
      newErrors.goals = 'Please select at least one goal';
    }
    
    if (formData.problems.length === 0) {
      newErrors.problems = 'Please select at least one challenge';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      setErrors({});
    } else if (step === 2 && validateStep2()) {
      setStep(3);
      setErrors({});
    } else if (step === 3 && validateStep3()) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      // Store onboarding data
      await AsyncStorage.setItem('userProfile', JSON.stringify(formData));
      await AsyncStorage.setItem('onboardingCompleted', 'true');
      
      // FIXED NAVIGATION - This will work
      // The red line under this is just TypeScript warning, ignore it
      router.replace('/(tabs)/home');
      
    } catch (error) {
      Alert.alert('Error', 'Failed to save profile. Please try again.');
      setLoading(false);
    }
  };

  const toggleSelection = (item: string, field: 'goals' | 'problems') => {
    setFormData(prev => {
      const current = prev[field];
      if (current.includes(item)) {
        return { ...prev, [field]: current.filter(i => i !== item) };
      } else {
        return { ...prev, [field]: [...current, item] };
      }
    });
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <ThemedText variant="h3" style={styles.stepTitle}>Tell us about yourself</ThemedText>
      <Input
        label="Age"
        placeholder="Enter your age"
        leftIcon="calendar-outline"
        value={formData.age}
        onChangeText={(text) => {
          setFormData({ ...formData, age: text });
          if (errors.age) setErrors({ ...errors, age: '' });
        }}
        keyboardType="numeric"
        error={errors.age}
      />
      
      <View style={styles.genderContainer}>
        <ThemedText variant="body2" color="textSecondary" style={styles.label}>Gender *</ThemedText>
        <View style={styles.optionsRow}>
          {['Male', 'Female', 'Other'].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                {
                  borderColor: formData.gender === option ? colors.primary : colors.border,
                  backgroundColor: formData.gender === option ? colors.primary + '20' : 'transparent',
                },
              ]}
              onPress={() => {
                setFormData({ ...formData, gender: option });
                if (errors.gender) setErrors({ ...errors, gender: '' });
              }}
            >
              <ThemedText color={getTextColor(formData.gender === option)}>
                {option}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
        {errors.gender && (
          <ThemedText variant="caption" color="error" style={styles.errorText}>
            {errors.gender}
          </ThemedText>
        )}
      </View>

      <Input
        label="Location"
        placeholder="City/District"
        leftIcon="location-outline"
        value={formData.location}
        onChangeText={(text) => {
          setFormData({ ...formData, location: text });
          if (errors.location) setErrors({ ...errors, location: '' });
        }}
        error={errors.location}
      />
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <ThemedText variant="h3" style={styles.stepTitle}>Your Professional Details</ThemedText>
      <Input
        label="Profession"
        placeholder="e.g., Teacher, Farmer, Student"
        leftIcon="briefcase-outline"
        value={formData.profession}
        onChangeText={(text) => {
          setFormData({ ...formData, profession: text });
          if (errors.profession) setErrors({ ...errors, profession: '' });
        }}
        error={errors.profession}
      />
      
      <Input
        label="Monthly Income (₹)"
        placeholder="Enter approximate income"
        leftIcon="cash-outline"
        value={formData.monthlyIncome}
        onChangeText={(text) => {
          setFormData({ ...formData, monthlyIncome: text });
          if (errors.monthlyIncome) setErrors({ ...errors, monthlyIncome: '' });
        }}
        keyboardType="numeric"
        error={errors.monthlyIncome}
      />
      
      <View style={styles.categoryContainer}>
        <ThemedText variant="body2" color="textSecondary" style={styles.label}>Category *</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                {
                  borderColor: formData.category === category ? colors.primary : colors.border,
                  backgroundColor: formData.category === category ? colors.primary + '20' : 'transparent',
                },
              ]}
              onPress={() => {
                setFormData({ ...formData, category });
                if (errors.category) setErrors({ ...errors, category: '' });
              }}
            >
              <ThemedText color={getTextColor(formData.category === category)}>
                {category}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {errors.category && (
          <ThemedText variant="caption" color="error" style={styles.errorText}>
            {errors.category}
          </ThemedText>
        )}
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <ThemedText variant="h3" style={styles.stepTitle}>Your Goals & Challenges</ThemedText>
      
      <View style={styles.selectionContainer}>
        <ThemedText variant="body2" color="textSecondary" style={styles.label}>
          What are your goals? * (Select at least one)
        </ThemedText>
        <View style={styles.optionsGrid}>
          {goals.map((goal) => (
            <TouchableOpacity
              key={goal}
              style={[
                styles.gridItem,
                {
                  borderColor: formData.goals.includes(goal) ? colors.primary : colors.border,
                  backgroundColor: formData.goals.includes(goal) ? colors.primary + '20' : 'transparent',
                },
              ]}
              onPress={() => toggleSelection(goal, 'goals')}
            >
              <ThemedText 
                color={getTextColor(formData.goals.includes(goal))}
                style={styles.gridItemText}
              >
                {goal}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
        {errors.goals && (
          <ThemedText variant="caption" color="error" style={styles.errorText}>
            {errors.goals}
          </ThemedText>
        )}
      </View>

      <View style={styles.selectionContainer}>
        <ThemedText variant="body2" color="textSecondary" style={styles.label}>
          What challenges are you facing? * (Select at least one)
        </ThemedText>
        <View style={styles.optionsGrid}>
          {problems.map((problem) => (
            <TouchableOpacity
              key={problem}
              style={[
                styles.gridItem,
                {
                  borderColor: formData.problems.includes(problem) ? colors.primary : colors.border,
                  backgroundColor: formData.problems.includes(problem) ? colors.primary + '20' : 'transparent',
                },
              ]}
              onPress={() => toggleSelection(problem, 'problems')}
            >
              <ThemedText 
                color={getTextColor(formData.problems.includes(problem))}
                style={styles.gridItemText}
              >
                {problem}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
        {errors.problems && (
          <ThemedText variant="caption" color="error" style={styles.errorText}>
            {errors.problems}
          </ThemedText>
        )}
      </View>
    </View>
  );

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    } else {
      router.back();
    }
  };

  return (
    <ThemedView variant="background" style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.header}>
        <ThemedText variant="h2">Let's personalize your experience</ThemedText>
        <ThemedText variant="body1" color="textSecondary" style={styles.stepIndicator}>
          Step {step} of 3
        </ThemedText>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${(step/3)*100}%`, backgroundColor: colors.primary }]} />
      </View>

      <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={step === 3 ? "Get Recommendations" : "Continue"}
          onPress={handleNext}
          loading={loading}
          style={styles.button}
        />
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
    marginBottom: 16,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 20,
  },
  stepIndicator: {
    marginTop: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  formContainer: {
    flex: 1,
  },
  stepContainer: {
    gap: 20,
    paddingBottom: 20,
  },
  stepTitle: {
    marginBottom: 8,
  },
  label: {
    marginBottom: 8,
  },
  errorText: {
    marginTop: 4,
    color: '#FF3B30',
  },
  genderContainer: {
    marginBottom: 8,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  optionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
  },
  categoryContainer: {
    marginBottom: 8,
  },
  categoriesScroll: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 20,
    marginRight: 8,
  },
  selectionContainer: {
    marginBottom: 20,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  gridItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 20,
    minWidth: '45%',
    alignItems: 'center',
  },
  gridItemText: {
    fontSize: 14,
  },
  footer: {
    marginTop: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  button: {
    width: '100%',
  },
});