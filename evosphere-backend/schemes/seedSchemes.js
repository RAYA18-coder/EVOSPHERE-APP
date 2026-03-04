const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Scheme = require('../models/Scheme');

dotenv.config();

const sampleSchemes = [
  {
    name: "PM Kisan Samman Nidhi",
    description: "Income support scheme for farmers providing ₹6000 per year in three installments",
    shortDescription: "Direct cash transfer to farmers",
    category: "agriculture",
    department: "Ministry of Agriculture",
    eligibility: {
      minAge: 18,
      maxAge: 65,
      gender: ["Male", "Female", "Other"],
      incomeLimit: 200000,
      categories: ["farmer"],
      location: ["All"],
      profession: ["Farmer"]
    },
    benefits: {
      financial: "₹6000 per year",
      benefitType: "cash transfer",
      amount: "6000",
      duration: "Annual",
      otherBenefits: ["Direct bank transfer"]
    },
    application: {
      process: "Apply through local agriculture office or online portal",
      documents: ["Aadhaar Card", "Land documents", "Bank account details"],
      applicationLink: "https://pmkisan.gov.in",
      helpline: "011-23381092"
    },
    tags: ["farmer", "income support", "agriculture", "cash transfer"]
  },
  {
    name: "Startup India Seed Fund",
    description: "Financial assistance to startups for proof of concept, prototype development, product trials, market entry",
    category: "startup",
    department: "DPIIT",
    eligibility: {
      minAge: 18,
      categories: ["entrepreneur", "startup"],
      profession: ["Entrepreneur"]
    },
    benefits: {
      financial: "Up to ₹20 lakhs",
      benefitType: "grant",
      amount: "2000000"
    },
    application: {
      documents: ["Business plan", "Incorporation certificate", "Pitch deck"]
    },
    tags: ["startup", "funding", "business", "entrepreneur"]
  },
  {
    name: "National Scholarship Portal",
    description: "One-stop solution for multiple scholarships offered by central and state governments",
    category: "education",
    eligibility: {
      categories: ["student"],
      profession: ["Student"]
    },
    benefits: {
      benefitType: "scholarship"
    },
    tags: ["student", "scholarship", "education"]
  },
  {
    name: "Mudra Loan",
    description: "Loans up to ₹10 lakhs for non-corporate, non-farm small/micro enterprises",
    category: "business",
    eligibility: {
      minAge: 18,
      categories: ["entrepreneur", "small business"],
      profession: ["Business Owner"]
    },
    benefits: {
      financial: "Up to ₹10 lakhs",
      benefitType: "loan"
    },
    tags: ["loan", "business", "entrepreneur"]
  },
  {
    name: "Skill India Program",
    description: "Free skill training programs for youth to enhance employability",
    category: "skill_development",
    eligibility: {
      minAge: 15,
      maxAge: 45,
      categories: ["student", "job seeker"],
      profession: ["Student", "Unemployed"]
    },
    benefits: {
      benefitType: "training",
      otherBenefits: ["Certification", "Placement assistance"]
    },
    tags: ["skill", "training", "job", "career"]
  },
  // Add 25 more schemes covering all categories...
  {
    name: "PM Awas Yojana",
    description: "Housing for All scheme",
    category: "housing",
    eligibility: {
      incomeLimit: 300000
    }
  },
  {
    name: "Ayushman Bharat",
    description: "Health insurance coverage",
    category: "healthcare",
    eligibility: {
      categories: ["below poverty line"]
    }
  },
  {
    name: "Sukanya Samriddhi Yojana",
    description: "Savings scheme for girl child",
    category: "women",
    eligibility: {
      gender: ["Female"],
      minAge: 0,
      maxAge: 10
    }
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Scheme.deleteMany({});
    console.log('Cleared existing schemes');
    
    await Scheme.insertMany(sampleSchemes);
    console.log(`Added ${sampleSchemes.length} sample schemes`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();