import parseYoutubeUrl from './parseYoutubeUrl';

describe('parseYoutubeUrl', () => {
	it.each([
		['https://www.youtube.com/watch?v=NaC2rdCnMok', 'NaC2rdCnMok'],
		['https://youtube.com/watch?v=NaC2rdCnMok&t=42s', 'NaC2rdCnMok'],
		['https://m.youtube.com/watch?v=NaC2rdCnMok', 'NaC2rdCnMok'],
		['https://music.youtube.com/watch?v=NaC2rdCnMok', 'NaC2rdCnMok'],
		['https://youtu.be/NaC2rdCnMok', 'NaC2rdCnMok'],
		['https://youtu.be/NaC2rdCnMok?si=abcdef', 'NaC2rdCnMok'],
		['https://www.youtube.com/embed/NaC2rdCnMok', 'NaC2rdCnMok'],
		['https://www.youtube.com/shorts/NaC2rdCnMok', 'NaC2rdCnMok'],
		['https://www.youtube.com/live/NaC2rdCnMok', 'NaC2rdCnMok'],
		['www.youtube.com/watch?v=NaC2rdCnMok', 'NaC2rdCnMok'],
		['youtu.be/NaC2rdCnMok', 'NaC2rdCnMok'],
		['  https://www.youtube.com/watch?v=NaC2rdCnMok  ', 'NaC2rdCnMok']
	])('should parse %s', (link, expectedId) => {
		expect(parseYoutubeUrl(link)).toBe(expectedId);
	});

	it.each([
		['not a youtube link'],
		['https://www.youtube.com/watch?v='],
		['https://www.youtube.com/watch?v=short'],
		['https://www.youtube.com/playlist?list=PL1234567890'],
		['https://example.com/watch?v=NaC2rdCnMok'],
		['https://youtube.com.evil.com/watch?v=NaC2rdCnMok'],
		[''],
		[null],
		[undefined]
	])('should return null for %s', link => {
		expect(parseYoutubeUrl(link)).toBeNull();
	});
});
