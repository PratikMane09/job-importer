const express = require('express');
const { getImportHistory, triggerManualImport } = require('../controllers/importController');

const router = express.Router();

router.get('/history', getImportHistory);
router.post('/trigger', triggerManualImport);

module.exports = router;
