const ImportLog = require('../models/ImportLog');
const logger = require('../utils/logger');

const createImportLog = async (fileName) => {
  try {
    const log = new ImportLog({
      fileName,
      status: 'processing',
      timestamp: new Date(),
    });
    await log.save();
    return log;
  } catch (error) {
    logger.error('Error creating import log:', error.message);
    throw error;
  }
};

const updateImportLog = async (logId, updates) => {
  try {
    await ImportLog.findByIdAndUpdate(logId, updates);
  } catch (error) {
    logger.error('Error updating import log:', error.message);
  }
};

const getImportLogs = async (page = 1, limit = 20) => {
  try {
    const skip = (page - 1) * limit;
    const logs = await ImportLog.find()
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await ImportLog.countDocuments();
    
    return {
      logs,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    logger.error('Error fetching import logs:', error.message);
    throw error;
  }
};

module.exports = {
  createImportLog,
  updateImportLog,
  getImportLogs,
};
