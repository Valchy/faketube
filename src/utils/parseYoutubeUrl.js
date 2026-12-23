const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

// Extract a YouTube video ID from a YouTube URL, or return null if it is not a valid video URL
export default function parseYoutubeUrl(link) {
	if (typeof link !== 'string') return null;

	const trimmedLink = link.trim();
	if (!trimmedLink) return null;

	let url;

	try {
		url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(trimmedLink) ? trimmedLink : `https://${trimmedLink}`);
	} catch {
		return null;
	}

	const hostname = url.hostname.toLowerCase().replace(/^(www|m|music)\./, '');
	let videoId = null;

	if (hostname === 'youtu.be') {
		videoId = url.pathname.split('/')[1];
	} else if (hostname === 'youtube.com' || hostname === 'youtube-nocookie.com') {
		if (url.pathname === '/watch') {
			videoId = url.searchParams.get('v');
		} else {
			const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/]+)/);
			videoId = match?.[1];
		}
	}

	if (!videoId || !YOUTUBE_ID_REGEX.test(videoId)) return null;

	return videoId;
}
