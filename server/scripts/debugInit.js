const fs = require('fs');
const path = require('path');
const db = require('../config/database');

const schemaPath = path.join(__dirname, '../../database/schema.sql');
console.log('Schema path:', schemaPath);

try {
  const schema = fs.readFileSync(schemaPath, 'utf8');
  console.log('Schema length:', schema.length);
  db.exec(schema);
  console.log('Schema executed successfully');
} catch (error) {
  console.error('Error reading or executing schema:', error.message);
}
