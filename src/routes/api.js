const express = require('express');
const router = express.Router();
const { downloadTikTok } = require('../services/tiktok');
const { downloadYouTube } = require('../services/youtube');
const { downloadInstagram } = require('../services/instagram');
const { isValidKey, createKey } = require('../utils/apikey');

// Middleware to check API Key
const checkApiKey = (req, res, next) => {
    const apikey = req.query.apikey;
    if (!apikey) {
        return res.status(401).json({ status: false, message: 'API Key is required.' });
    }
    if (!isValidKey(apikey)) {
        return res.status(403).json({ status: false, message: 'Invalid API Key.' });
    }
    next();
};

// TikTok Route
router.get('/tiktok', checkApiKey, async (req, res) => {
    const url = req.query.url;
    if (!url) return res.status(400).json({ status: false, message: 'URL is required' });

    const result = await downloadTikTok(url);
    res.json(result);
});

// YouTube Route
router.get('/youtube', checkApiKey, async (req, res) => {
    const url = req.query.url;
    if (!url) return res.status(400).json({ status: false, message: 'URL is required' });

    const result = await downloadYouTube(url);
    res.json(result);
});

// Instagram Route
router.get('/instagram', checkApiKey, async (req, res) => {
    const url = req.query.url;
    if (!url) return res.status(400).json({ status: false, message: 'URL is required' });

    const result = await downloadInstagram(url);
    res.json(result);
});

// Admin Route to Create Key (Protected by secret)
router.get('/create-key', (req, res) => {
    const secret = req.query.secret;
    const username = req.query.username || 'user';

    // Change this secret!
    if (secret !== 'admin123') {
        return res.status(403).json({ status: false, message: 'Forbidden' });
    }

    const newKey = createKey(username);
    res.json({ status: true, data: newKey });
});

module.exports = router;
