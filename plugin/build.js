require('dotenv').config();
const { execSync } = require('child_process');

const siteUrl = process.env.SITE_URL || 'http://localhost:3000';

try {
  execSync(`npx esbuild code.ts --bundle --outfile=dist/code.js --define:process.env.SITE_URL=\