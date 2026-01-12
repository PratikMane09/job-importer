require('dotenv').config();
const jobQueue = require('../config/queue');
const connectDB = require('../config/database');
const { bulkUpsertJobs } = require('../services/jobService');
const ImportLog = require('../models/ImportLog');
const logger = require('../utils/logger');

connectDB();

const concurrency = parseInt(process.env.MAX_CONCURRENCY) || 5;

jobQueue.process('import-jobs', concurrency, async (job) => {
  const { logId, jobs, apiUrl } = job.data;
  
  logger.info(`Processing ${jobs.length} jobs from ${apiUrl}`);
  
  try {
    const results = await bulkUpsertJobs(jobs);
    
    // Update the import log
    await ImportLog.findByIdAndUpdate(logId, {
      $inc: {
        totalImported: results.newJobs + results.updatedJobs,
        newJobs: results.newJobs,
        updatedJobs: results.updatedJobs,
        failedJobs: results.failedJobs,
      },
      $push: {
        failureReasons: { $each: results.failures },
      },
    });
    
    logger.info(`✅ Processed batch: ${results.newJobs} new, ${results.updatedJobs} updated, ${results.failedJobs} failed`);
    
    return results;
  } catch (error) {
    logger.error('Worker processing error:', error.message);
    
    // Mark import as failed
    await ImportLog.findByIdAndUpdate(logId, {
      status: 'failed',
    });
    
    throw error;
  }
});

// When all jobs for an import are done, mark as completed
jobQueue.on('completed', async (job) => {
  logger.info(`Job ${job.id} completed successfully`);
  
  // Check if this was the last job for this import
  const { logId } = job.data;
  const waitingCount = await jobQueue.getWaitingCount();
  const activeCount = await jobQueue.getActiveCount();
  
  if (waitingCount === 0 && activeCount === 0) {
    // All jobs done, mark import as completed
    await ImportLog.findByIdAndUpdate(logId, {
      status: 'completed',
      processingTime: Date.now() - job.timestamp,
    });
    logger.info(`✅ Import ${logId} marked as COMPLETED`);
  }
});

jobQueue.on('failed', async (job, err) => {
  logger.error(`Job ${job.id} failed:`, err.message);
  
  // Mark import as failed
  const { logId } = job.data;
  await ImportLog.findByIdAndUpdate(logId, {
    status: 'failed',
  });
});

jobQueue.on('error', (error) => {
  logger.error('Queue error:', error);
});

logger.info(`🚀 Worker started with concurrency: ${concurrency}`);
