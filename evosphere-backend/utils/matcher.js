const Scheme = require('../models/Scheme');

const getRecommendations = async (user) => {
  try {
    const { profile } = user;
    if (!profile) return [];

    // Build query based on user profile
    let query = { status: 'active' };
    
    // Age filter
    if (profile.age) {
      query['eligibility.minAge'] = { $lte: parseInt(profile.age) };
      query['eligibility.maxAge'] = { $gte: parseInt(profile.age) };
    }
    
    // Gender filter
    if (profile.gender) {
      query['eligibility.gender'] = { $in: [profile.gender, 'All', ''] };
    }
    
    // Income filter
    if (profile.monthlyIncome) {
      query['eligibility.incomeLimit'] = { $gte: parseInt(profile.monthlyIncome) };
    }
    
    // Category filter
    if (profile.category) {
      query['eligibility.categories'] = profile.category;
    }
    
    // Location filter
    if (profile.location) {
      query['eligibility.location'] = { $in: [profile.location, 'All', ''] };
    }
    
    // Goals filter
    if (profile.goals && profile.goals.length > 0) {
      query.category = { $in: profile.goals.map(g => g.toLowerCase()) };
    }

    // Get all potentially eligible schemes
    const schemes = await Scheme.find(query).limit(50);

    // Score each scheme
    const scoredSchemes = schemes.map(scheme => {
      let score = 0;
      
      // Age match score
      if (profile.age) {
        if (scheme.eligibility.minAge <= profile.age && 
            (!scheme.eligibility.maxAge || scheme.eligibility.maxAge >= profile.age)) {
          score += 20;
        }
      }
      
      // Category match score
      if (profile.category && scheme.eligibility.categories) {
        if (scheme.eligibility.categories.includes(profile.category)) {
          score += 25;
        }
      }
      
      // Income match score
      if (profile.monthlyIncome && scheme.eligibility.incomeLimit) {
        if (profile.monthlyIncome <= scheme.eligibility.incomeLimit) {
          score += 15;
        }
      }
      
      // Goal match score
      if (profile.goals && profile.goals.length > 0) {
        if (profile.goals.some(goal => 
          scheme.category.includes(goal.toLowerCase()) ||
          scheme.tags?.includes(goal.toLowerCase())
        )) {
          score += 30;
        }
      }
      
      // Recent schemes get bonus
      const daysOld = (Date.now() - new Date(scheme.createdAt)) / (1000 * 60 * 60 * 24);
      if (daysOld < 30) score += 10;
      
      return {
        ...scheme.toObject(),
        matchScore: score,
        successProbability: calculateSuccessProbability(score, profile, scheme)
      };
    });

    // Sort by score and return top matches
    return scoredSchemes
      .filter(s => s.matchScore > 30) // Only show relevant matches
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 15);

  } catch (error) {
    console.error('Recommendation error:', error);
    return [];
  }
};

const calculateSuccessProbability = (score, userProfile, scheme) => {
  // Simple probability calculation based on score and factors
  let probability = score;
  
  // Adjust based on document requirements
  if (scheme.application?.documents?.length > 5) {
    probability -= 10;
  }
  
  // Adjust based on deadline
  if (scheme.application?.deadline) {
    const daysUntilDeadline = Math.ceil(
      (new Date(scheme.application.deadline) - new Date()) / (1000 * 60 * 60 * 24)
    );
    if (daysUntilDeadline < 7) probability -= 15;
    if (daysUntilDeadline < 30) probability -= 5;
  }
  
  // Ensure within bounds
  return Math.min(95, Math.max(10, probability));
};

module.exports = { getRecommendations };