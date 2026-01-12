require('dotenv').config();
const mongoose = require('mongoose');
const { runImportJob } = require('../src/jobs/scheduledImport');
const logger = require('../src/utils/logger');

const trigger = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        logger.info("Triggering manual import...");
        await runImportJob();
        console.log("Import triggered. Check worker logs.");
    } catch (err) {
        console.error(err);
    }
};

trigger();
