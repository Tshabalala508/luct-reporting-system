const db = require('../config/database');

const stmt = db.prepare('SELECT COUNT(*) as count FROM classes');
const result = stmt.get();
console.log('Number of classes in DB:', result.count);
