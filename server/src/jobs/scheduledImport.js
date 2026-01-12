const cron = require('node-cron');
const { API_SOURCES, fetchJobsFromAPI } = require('../services/apiService');
const { createImportLog, updateImportLog } = require('../services/importService');
const jobQueue = require('../config/queue');
const logger = require('../utils/logger');
const ImportLog = require('../models/ImportLog');

const BATCH_SIZE = parseInt(process.env.BATCH_SIZE) || 50;

const runImportJob = async () => {
  logger.info('🔄 Starting scheduled import job...');
  
  for (const apiUrl of API_SOURCES) {
    const startTime = Date.now();
    
    try {
      const importLog = await createImportLog(apiUrl);
      const jobs = await fetchJobsFromAPI(apiUrl);
      
      if (jobs.length === 0) {
        // No jobs found, mark as completed
        await ImportLog.findByIdAndUpdate(importLog._id, {
          status: 'completed',
          totalFetched: 0,
          processingTime: Date.now() - startTime,
        });
        logger.info(`No jobs found for ${apiUrl}`);
        continue;
      }
      
      await ImportLog.findByIdAndUpdate(importLog._id, {
        totalFetched: jobs.length,
      });
      
      // Add jobs to queue in batches
      const batchPromises = [];
      for (let i = 0; i < jobs.length; i += BATCH_SIZE) {
        const batch = jobs.slice(i, i + BATCH_SIZE);
        batchPromises.push(
          jobQueue.add('import-jobs', {
            logId: importLog._id,
            jobs: batch,
            apiUrl,
            timestamp: startTime,
          })
        );
      }
      
      await Promise.all(batchPromises);
      logger.info(`✅ Added ${jobs.length} jobs to queue for ${apiUrl}`);
      
    } catch (error) {
      logger.error(`Import failed for ${apiUrl}:`, error);
      logger.error(error.stack);
    }
  }
};

const startScheduledJobs = () => {
  // Run every hour
  cron.schedule('0 * * * *', () => {
    logger.info('⏰ Cron triggered: Running import job');
    runImportJob();
  });
  
  logger.info('✅ Scheduled job initialized (runs every hour)');
  
  // Optionally run once on startup (for testing)
  // runImportJob();
};

module.exports = {
  runImportJob,
  startScheduledJobs,
};
