const { createClient } = require('redis');
const logger = require('../utils/logger');

const redisClient = createClient({
  url: process.env.REDIS_URL || `redis://${process.env.REDIS_HOST || '127.0.0.1'}:${process.env.REDIS_PORT || 6379}`
});

redisClient.connect().catch((err) => {
  logger.error('❌ Redis Connection Error:', err);
});

redisClient.on('connect', () => {
  logger.info('✅ Redis Connected Successfully');
});

redisClient.on('error', (err) => {
  logger.error('❌ Redis Error:', err);
});

module.exports = redisClient;