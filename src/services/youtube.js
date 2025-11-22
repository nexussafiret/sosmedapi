const ytdl = require('ytdl-core');

const downloadYouTube = async (url) => {
    try {
        if (!ytdl.validateURL(url)) {
            return { status: false, message: 'Invalid YouTube URL' };
        }

        const info = await ytdl.getInfo(url);
        const formats = ytdl.filterFormats(info.formats, 'videoandaudio');

        // Get best quality video
        const bestFormat = formats.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0))[0];

        return {
            status: true,
            platform: 'youtube',
            title: info.videoDetails.title,
            thumbnail: info.videoDetails.thumbnails[info.videoDetails.thumbnails.length - 1].url,
            duration: info.videoDetails.lengthSeconds,
            author: info.videoDetails.author.name,
            downloads: {
                video: bestFormat ? bestFormat.url : null,
                formats: formats.map(f => ({
                    quality: f.qualityLabel,
                    container: f.container,
                    url: f.url,
                    hasAudio: f.hasAudio,
                    hasVideo: f.hasVideo
                }))
            }
        };
    } catch (error) {
        console.error('YouTube Error:', error);
        return { status: false, message: 'Failed to process YouTube video. ' + error.message };
    }
};

module.exports = { downloadYouTube };
