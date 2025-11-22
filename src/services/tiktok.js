const axios = require('axios');

const downloadTikTok = async (url) => {
    try {
        const response = await axios.post('https://www.tikwm.com/api/', {
            url: url,
            count: 12,
            cursor: 0,
            web: 1,
            hd: 1
        }, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36'
            }
        });

        if (response.data && response.data.code === 0) {
            const data = response.data.data;

            // Helper function to convert relative path to full URL
            const toFullUrl = (path) => {
                if (!path) return null;
                if (path.startsWith('http')) return path; // Already full URL
                return `https://www.tikwm.com${path}`; // Prepend base URL
            };

            return {
                status: true,
                platform: 'tiktok',
                title: data.title,
                cover: toFullUrl(data.cover),
                author: {
                    nickname: data.author.nickname,
                    avatar: toFullUrl(data.author.avatar)
                },
                downloads: {
                    nowm: toFullUrl(data.play), // No watermark
                    wm: toFullUrl(data.wmplay), // With watermark
                    music: toFullUrl(data.music) // Audio
                },
                stats: {
                    views: data.play_count,
                    likes: data.digg_count,
                    comments: data.comment_count,
                    shares: data.share_count
                }
            };
        } else {
            return { status: false, message: 'Video not found or private.' };
        }
    } catch (error) {
        console.error('TikTok Error:', error);
        return { status: false, message: 'Internal Server Error' };
    }
};

module.exports = { downloadTikTok };
