import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ThemedView } from '../components/themed-view';
import { ThemedText } from '../components/themed-text';
import { Button } from '../components/Button';
import { useThemeColor } from '../hooks/use-theme-color';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

// Mock data for scheme details
const schemeDetails = {
  id: '1',
  title: 'National Scholarship Portal',
  category: 'Education',
  department: 'Ministry of Education',
  deadline: 'December 31, 2024',
  amount: 'Up to ₹50,000 per year',
  eligibility: [
    'Family income less than ₹8 lakh per annum',
    'Minimum 60% marks in previous examination',
    'Indian citizen',
    'Enrolled in recognized institution',
  ],
  benefits: [
    'Tuition fee coverage',
    'Maintenance allowance',
    'Book grant',
    'Computer/laptop allowance',
  ],
  documents: [
    'Aadhar Card',
    'Income Certificate',
    'Previous year marksheet',
    'Bank account details',
    'Passport size photograph',
  ],
  description:
    'The National Scholarship Portal is a one-stop solution for all scholarship needs in India. It provides a streamlined process for application, verification, and disbursal of scholarships to eligible students.',
  steps: [
    'Register on the portal',
    'Fill the application form',
    'Upload required documents',
    'Submit to institution for verification',
    'Track application status',
  ],
};

export default function RecommendScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const colors = useThemeColor();
  const [activeTab, setActiveTab] = useState('overview');
  const [isSaved, setIsSaved] = useState(false);

  return (
    <ThemedView variant="background" style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <ThemedText variant="h4">{schemeDetails.title}</ThemedText>
        <TouchableOpacity onPress={() => setIsSaved(!isSaved)}>
          <Icon
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={colors.primary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={[styles.hero, { backgroundColor: colors.primary }]}>
          <View style={styles.heroContent}>
            <View style={[styles.categoryBadge, { backgroundColor: colors.primaryLight }]}>
              <ThemedText color="background" variant="caption">
                {schemeDetails.category}
              </ThemedText>
            </View>
            <ThemedText color="background" variant="h2" style={styles.heroTitle}>
              {schemeDetails.title}
            </ThemedText>
            <ThemedText color="background" variant="body2" style={styles.heroDepartment}>
              {schemeDetails.department}
            </ThemedText>
          </View>
        </View>

        {/* Tabs */}
        <View style={[styles.tabs, { borderBottomColor: colors.border }]}>
          {['overview', 'eligibility', 'documents'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && { borderBottomColor: colors.primary },
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <ThemedText
                color={activeTab === tab ? 'primary' : 'textSecondary'}
                variant="body2"
                style={styles.tabText}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.content}>
          {activeTab === 'overview' && (
            <>
              <View style={styles.infoCards}>
                <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
                  <Icon name="calendar" size={20} color={colors.primary} />
                  <ThemedText variant="caption" color="textSecondary">
                    Deadline
                  </ThemedText>
                  <ThemedText variant="body2" style={styles.infoCardValue}>
                    {schemeDetails.deadline}
                  </ThemedText>
                </View>
                <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
                  <Icon name="cash" size={20} color={colors.primary} />
                  <ThemedText variant="caption" color="textSecondary">
                    Amount
                  </ThemedText>
                  <ThemedText variant="body2" style={styles.infoCardValue}>
                    {schemeDetails.amount}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.section}>
                <ThemedText variant="h4" style={styles.sectionTitle}>
                  About the Scheme
                </ThemedText>
                <ThemedText variant="body1" color="textSecondary">
                  {schemeDetails.description}
                </ThemedText>
              </View>

              <View style={styles.section}>
                <ThemedText variant="h4" style={styles.sectionTitle}>
                  Key Benefits
                </ThemedText>
                {schemeDetails.benefits.map((benefit, index) => (
                  <View key={index} style={styles.bulletPoint}>
                    <Icon name="checkmark-circle" size={20} color={colors.success} />
                    <ThemedText variant="body2" style={styles.bulletText}>
                      {benefit}
                    </ThemedText>
                  </View>
                ))}
              </View>

              <View style={styles.section}>
                <ThemedText variant="h4" style={styles.sectionTitle}>
                  Application Process
                </ThemedText>
                {schemeDetails.steps.map((step, index) => (
                  <View key={index} style={styles.stepItem}>
                    <View style={[styles.stepNumber, { backgroundColor: colors.primary + '20' }]}>
                      <ThemedText color="primary" variant="caption">
                        {index + 1}
                      </ThemedText>
                    </View>
                    <ThemedText variant="body2">{step}</ThemedText>
                  </View>
                ))}
              </View>
            </>
          )}

          {activeTab === 'eligibility' && (
            <>
              <View style={styles.eligibilityScore}>
                <View style={[styles.scoreCircle, { borderColor: colors.success }]}>
                  <ThemedText variant="h2" color="success">
                    85%
                  </ThemedText>
                  <ThemedText variant="caption" color="textSecondary">
                    Match Score
                  </ThemedText>
                </View>
                <View style={styles.scoreDetails}>
                  <ThemedText variant="h4">You're eligible!</ThemedText>
                  <ThemedText variant="body2" color="textSecondary">
                    Based on your profile, you meet most criteria
                  </ThemedText>
                </View>
              </View>

              <View style={styles.section}>
                <ThemedText variant="h4" style={styles.sectionTitle}>
                  Eligibility Criteria
                </ThemedText>
                {schemeDetails.eligibility.map((item, index) => (
                  <View key={index} style={styles.eligibilityItem}>
                    <View style={[styles.eligibilityDot, { backgroundColor: colors.success }]} />
                    <ThemedText variant="body2" style={styles.eligibilityText}>
                      {item}
                    </ThemedText>
                  </View>
                ))}
              </View>
            </>
          )}

          {activeTab === 'documents' && (
            <>
              <View style={styles.section}>
                <ThemedText variant="h4" style={styles.sectionTitle}>
                  Required Documents
                </ThemedText>
                {schemeDetails.documents.map((doc, index) => (
                  <View key={index} style={styles.documentItem}>
                    <Icon name="document-text" size={24} color={colors.primary} />
                    <View style={styles.documentInfo}>
                      <ThemedText variant="body2">{doc}</ThemedText>
                      <ThemedText variant="caption" color="textTertiary">
                        Required for verification
                      </ThemedText>
                    </View>
                    <Icon name="cloud-upload" size={24} color={colors.textTertiary} />
                  </View>
                ))}
              </View>

              <View style={[styles.tipCard, { backgroundColor: colors.primary + '10' }]}>
                <Icon name="information-circle" size={24} color={colors.primary} />
                <View style={styles.tipContent}>
                  <ThemedText variant="body2" style={styles.tipTitle}>
                    Pro Tip
                  </ThemedText>
                  <ThemedText variant="caption" color="textSecondary">
                    Keep scanned copies of all documents ready before starting application
                  </ThemedText>
                </View>
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Apply Button */}
      <View style={[styles.footer, { backgroundColor: colors.card }]}>
        <Button
          title="Apply Now"
          size="large"
          onPress={() => {}}
          style={styles.applyButton}
        />
      </View>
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
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  hero: {
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  heroContent: {
    alignItems: 'flex-start',
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  heroTitle: {
    marginBottom: 8,
  },
  heroDepartment: {
    opacity: 0.9,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: {
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  infoCardValue: {
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bulletText: {
    marginLeft: 12,
    flex: 1,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eligibilityScore: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  scoreDetails: {
    flex: 1,
  },
  eligibilityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  eligibilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  eligibilityText: {
    flex: 1,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  documentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  tipCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  footer: {
    padding: 20,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  applyButton: {
    width: '100%',
  },
});