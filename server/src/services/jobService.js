const Job = require('../models/Job');
const logger = require('../utils/logger');

const upsertJob = async (jobData) => {
  try {
    const result = await Job.findOneAndUpdate(
      { jobId: jobData.jobId },
      { $set: jobData },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const isNew = !result.updatedAt || 
      (result.createdAt && result.updatedAt && 
       result.createdAt.getTime() === result.updatedAt.getTime());

    return { success: true, isNew };
  } catch (error) {
    logger.error(`Error upserting job ${jobData.jobId}: ${error.message}`);
    return { success: false, error: error.message };
  }
};

const bulkUpsertJobs = async (jobs) => {
  const results = {
    newJobs: 0,
    updatedJobs: 0,
    failedJobs: 0,
    failures: [],
  };

  for (const job of jobs) {
    const result = await upsertJob(job);
    
    if (result.success) {
      if (result.isNew) {
        results.newJobs++;
      } else {
        results.updatedJobs++;
      }
    } else {
      results.failedJobs++;
      results.failures.push({
        jobId: job.jobId,
        reason: result.error,
      });
    }
  }

  return results;
};

module.exports = {
  upsertJob,
  bulkUpsertJobs,
};
