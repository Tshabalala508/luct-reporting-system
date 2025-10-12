const db = require('./config/database');
const hashedPassword = '$2a$10$knQC6FYGsW34UnyMSiEf7eSppcopNV62v535pPGbW11mLsWjppnKi';
db.prepare('UPDATE users SET password = ? WHERE email = ?').run(hashedPassword, 'lecturer1@luct.edu');
console.log('Password updated for lecturer1@luct.edu');
