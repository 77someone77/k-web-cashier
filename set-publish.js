// Run by the GitHub workflow before building: tells the app which GitHub repo to check for updates.
const fs = require('fs');
const p = JSON.parse(fs.readFileSync('package.json', 'utf8'));
p.build.publish = [{ provider: 'github', owner: process.env.OWNER, repo: process.env.REPO, releaseType: 'release' }];
fs.writeFileSync('package.json', JSON.stringify(p, null, 2));
console.log('update source:', process.env.OWNER + '/' + process.env.REPO);
