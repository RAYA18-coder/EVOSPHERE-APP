const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    index: true
  },
  description: {
    type: String,
    required: true
  },
  shortDescription: String,
  category: {
    type: String,
    required: true,
    enum: [
      'education', 'agriculture', 'business', 'healthcare', 
      'housing', 'skill_development', 'women', 'senior_citizen',
      'job', 'loan', 'scholarship', 'grant', 'startup'
    ]
  },
  subCategory: String,
  department: String,
  ministry: String,
  
  // Eligibility criteria
  eligibility: {
    minAge: Number,
    maxAge: Number,
    gender: [String],
    incomeLimit: Number,
    categories: [String],
    location: [String],
    profession: [String],
    educationQualification: String,
    otherCriteria: String
  },
  
  // Benefits
  benefits: {
    financial: String,
    benefitType: String,
    amount: String,
    duration: String,
    otherBenefits: [String]
  },
  
  // Application details
  application: {
    process: String,
    documents: [String],
    deadline: Date,
    applicationLink: String,
    helpline: String,
    website: String
  },
  
  // Metadata
  source: {
    name: String,
    url: String,
    lastScraped: Date
  },
  
  tags: [String],
  status: {
    type: String,
    enum: ['active', 'inactive', 'expired'],
    default: 'active'
  },
  
  views: {
    type: Number,
    default: 0
  },
  
  savedCount: {
    type: Number,
    default: 0
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for search
schemeSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Scheme', schemeSchema);