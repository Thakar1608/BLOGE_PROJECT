const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, 'db.json');

const initDB = () => {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify({ users: [], blogs: [] }, null, 2));
    }
};

const readDB = () => {
    try {
        const data = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(data);
    } catch(err) {
        return { users: [], blogs: [] };
    }
};

const writeDB = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

module.exports = { initDB, readDB, writeDB };
