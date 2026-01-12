const { getImportLogs } = require('../services/importService');
const { runImportJob } = require('../jobs/scheduledImport');

const getImportHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    
    const result = await getImportLogs(page, limit);
    
    res.json({
      success: true,
      data: result.logs,
      pagination: result.pagination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching import history',
      error: error.message,
    });
  }
};

const triggerManualImport = async (req, res) => {
  try {
    runImportJob();
    
    res.json({
      success: true,
      message: 'Manual import triggered successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error triggering import',
      error: error.message,
    });
  }
};

module.exports = {
  getImportHistory,
  triggerManualImport,
};
