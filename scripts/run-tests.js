// Runs the Postman collection with Newman, taking the Bitly account details from the environment
// so no credentials live in the repository.
const newman = require('newman');

const required = ['BITLY_ACCESS_TOKEN', 'BITLY_USERNAME', 'BITLY_EMAIL'];
const missing = required.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(`Set ${missing.join(', ')} before running the tests. See README.md.`);
  process.exit(1);
}

newman.run(
  {
    collection: require('../postman/Bitly.postman_collection.json'),
    envVar: [
      { key: 'baseUrl', value: 'https://api-ssl.bitly.com/v4' },
      { key: 'access_token', value: process.env.BITLY_ACCESS_TOKEN },
      { key: 'username', value: process.env.BITLY_USERNAME },
      { key: 'email', value: process.env.BITLY_EMAIL },
    ],
    reporters: ['cli', 'htmlextra'],
    reporter: { htmlextra: { export: 'newman/report.html', skipSensitiveData: true } },
  },
  (error, summary) => {
    if (error || summary.run.failures.length > 0) {
      process.exitCode = 1;
    }
  },
);
