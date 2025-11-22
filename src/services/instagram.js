const instagramGetUrl = require('instagram-url-direct');

const downloadInstagram = async (url) => {
    try {
        const result = await instagramGetUrl(url);

        if (result.url_list && result.url_list.length > 0) {
            return {
                status: true,
                platform: 'instagram',
                downloads: result.url_list, // Array of media URLs
                media_count: result.url_list.length
            };
        } else {
            return { status: false, message: 'No media found or private account.' };
        }
    } catch (error) {
        console.error('Instagram Error:', error);
        return { status: false, message: 'Failed to process Instagram link.' };
    }
};

module.exports = { downloadInstagram };
