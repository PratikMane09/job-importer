const axios = require('axios');
const { parseXMLToJSON } = require('../utils/xmlParser');
const logger = require('../utils/logger');

const API_SOURCES = [
  'https://jobicy.com/?feed=job_feed',
  'https://jobicy.com/?feed=job_feed&job_categories=smm&job_types=full-time',
  'https://jobicy.com/?feed=job_feed&job_categories=design-multimedia',
  'https://jobicy.com/?feed=job_feed&job_categories=data-science',
  'https://jobicy.com/?feed=job_feed&job_categories=copywriting',
  'https://jobicy.com/?feed=job_feed&job_categories=business',
  'https://jobicy.com/?feed=job_feed&job_categories=management',
  'https://www.higheredjobs.com/rss/articleFeed.cfm',
];

const fetchJobsFromAPI = async (apiUrl) => {
  try {
    logger.info(`Fetching jobs from: ${apiUrl}`);
    const response = await axios.get(apiUrl, {
      timeout: 30000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; JobImporter/1.0)',
      },
    });

    const jsonData = await parseXMLToJSON(response.data);
    const jobs = extractJobsFromFeed(jsonData, apiUrl);
    
    logger.info(`Fetched ${jobs.length} jobs from ${apiUrl}`);
    return jobs;
  } catch (error) {
    logger.error(`Error fetching from ${apiUrl}: ${error.message}`);
    throw error;
  }
};

const extractJobsFromFeed = (feedData, apiSource) => {
  try {
    let items = [];

    if (feedData.rss && feedData.rss.channel) {
      items = Array.isArray(feedData.rss.channel.item)
        ? feedData.rss.channel.item
        : [feedData.rss.channel.item];
    } else if (feedData.feed && feedData.feed.entry) {
      items = Array.isArray(feedData.feed.entry)
        ? feedData.feed.entry
        : [feedData.feed.entry];
    }

    return items.map((item) => {
      // FIX: Extract string value from guid object
      let jobId = item.guid || item.id || item.link;
      
      // If guid is an object (with _ property), extract the actual URL
      if (typeof jobId === 'object' && jobId._) {
        jobId = jobId._;
      }
      
      // Fallback to generating unique ID if still no valid jobId
      if (!jobId || typeof jobId !== 'string') {
        jobId = `${apiSource}-${Date.now()}-${Math.random()}`;
      }

      return {
        jobId: jobId,
        title: item.title || 'Untitled',
        company: item['jobicy:company'] || item['job_listing:company'] || item.author || 'Unknown',
        location: item['jobicy:location'] || item['job_listing:location'] || item.location || '',
        jobType: item['jobicy:type'] || item['job_listing:job_type'] || item.jobType || '',
        category: item.category || item['job_listing:category'] || '',
        description: item.description || item.content || item.summary || '',
        url: item.link || item.url || jobId || '',
        publishedDate: item.pubDate || item.published || new Date(),
        apiSource,
      };
    });
  } catch (error) {
    logger.error('Error extracting jobs from feed:', error.message);
    return [];
  }
};

module.exports = {
  API_SOURCES,
  fetchJobsFromAPI,
};
