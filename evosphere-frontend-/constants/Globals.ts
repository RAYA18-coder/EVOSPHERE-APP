export const Globals = {
  appName: 'EVOSPHERE',
  tagline: 'The Next-Gen Insight Engine',
  version: '1.0.0',
  apiUrl: 'https://api.evosphere.com/v1',
  graphqlUrl: 'https://api.evosphere.com/graphql',
  
  storageKeys: {
    userToken: '@evosphere_user_token',
    userData: '@evosphere_user_data',
    theme: '@evosphere_theme',
    onboardingCompleted: '@evosphere_onboarding_completed',
  },
  
  policyCategories: [
    { id: 'education', name: 'Education', icon: 'school' },
    { id: 'health', name: 'Health', icon: 'medical' },
    { id: 'finance', name: 'Finance', icon: 'wallet' },
    { id: 'housing', name: 'Housing', icon: 'home' },
    { id: 'employment', name: 'Employment', icon: 'briefcase' },
    { id: 'agriculture', name: 'Agriculture', icon: 'leaf' },
  ],
};