const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_PATH = path.join(__dirname, '../../data/apikeys.json');

// Initialize data file if not exists
if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify([], null, 2));
}

const getKeys = () => {
    try {
        const data = fs.readFileSync(DATA_PATH, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
};

const saveKeys = (keys) => {
    fs.writeFileSync(DATA_PATH, JSON.stringify(keys, null, 2));
};

const isValidKey = (key) => {
    const keys = getKeys();
    const found = keys.find(k => k.key === key);
    if (found) {
        // Check if expired (optional, not implemented yet)
        return true;
    }
    return false;
};

const createKey = (username, days = 30) => {
    const keys = getKeys();
    const newKey = {
        username,
        key: 'sk-' + uuidv4(),
        created_at: new Date().toISOString(),
        expires_in: days, // Just for record, logic not enforced in this MVP
        active: true
    };
    keys.push(newKey);
    saveKeys(keys);
    return newKey;
};

module.exports = { isValidKey, createKey, getKeys };
