const axios = require('axios');
const cheerio = require('cheerio');
const Scheme = require('../models/Scheme');

// List of government websites to scrape
const sources = [
  {
    name: 'National Portal of India',
    url: 'https://www.india.gov.in/my-government/schemes',
    category: 'general'
  },
  {
    name: 'MyScheme',
    url: 'https://www.myscheme.gov.in/',
    category: 'general'
  },
  // Add more sources
];

const scrapeSchemes = async (specificSources = null) => {
  const results = [];
  const sourcesToScrape = specificSources || sources;

  for (const source of sourcesToScrape) {
    try {
      console.log(`Scraping ${source.name}...`);
      
      // This is a template - actual scraping logic will depend on website structure
      const response = await axios.get(source.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; EvoSphereBot/1.0; +http://evosphere.com)'
        }
      });
      
      const $ = cheerio.load(response.data);
      
      // Example scraping pattern - modify based on actual website
      $('.scheme-item').each((i, element) => {
        const scheme = {
          name: $(element).find('.title').text().trim(),
          description: $(element).find('.description').text().trim(),
          category: source.category,
          source: {
            name: source.name,
            url: source.url,
            lastScraped: new Date()
          }
        };
        
        results.push(scheme);
      });
      
      // Save to database
      for (const scheme of results) {
        await Scheme.findOneAndUpdate(
          { name: scheme.name },
          scheme,
          { upsert: true, new: true }
        );
      }
      
      // Be respectful - don't hammer the servers
      await new Promise(resolve => setTimeout(resolve, 2000));
      
    } catch (error) {
      console.error(`Error scraping ${source.name}:`, error.message);
    }
  }
  
  return results;
};

module.exports = { scrapeSchemes };