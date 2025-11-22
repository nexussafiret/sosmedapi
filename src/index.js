const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get('/', (req, res) => {
    res.json({
        status: true,
        message: 'Social Media Downloader API is Running',
        endpoints: {
            tiktok: '/api/tiktok?url=...&apikey=...',
            youtube: '/api/youtube?url=...&apikey=...',
            instagram: '/api/instagram?url=...&apikey=...'
        },
        author: 'YourName'
    });
});

// API Routes
app.use('/api', apiRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ status: false, message: 'Route not found' });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
