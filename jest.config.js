module.exports = {
  testEnvironment: 'node',
  testTimeout: 30000,
  setupFilesAfterFramework: ['./tests/setup.js'],
  testMatch: ['**/tests/**/*.test.js'],
};