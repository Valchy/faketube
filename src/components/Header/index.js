import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { YouTubePlayerContext } from '../../context/YouTubePlayerContext';
import parseYoutubeUrl from '../../utils/parseYoutubeUrl';
import { Navbar } from './styles';
import Logo from './Logo';
import Search from './Search';
import Menu from './Menu';

export default function Header() {
	const navigate = useNavigate();
	const { darkMode, setVideoId, videoSearch, setVideoSearch, toggleDarkMode } = useContext(YouTubePlayerContext);

	// On search handler
	const handleSearch = (e, search) => {
		e.preventDefault();
		const trimmedSearch = search.trim();
		if (!trimmedSearch) return navigate('/');

		// Open video directly when a YouTube link is pasted into the search bar
		const videoId = parseYoutubeUrl(trimmedSearch);
		if (videoId) {
			setVideoId(videoId);
			return navigate(`/video?w=${videoId}`, { replace: true });
		}

		// Set state and navigate to url
		setVideoSearch(trimmedSearch);
		navigate(`/search?q=${encodeURIComponent(trimmedSearch)}`, { replace: true });
	};

	return (
		<Navbar>
			<Logo setVideoId={setVideoId} text="FakeTube" alt="Cartoonish looking youtube logo" />
			<Search handleSearch={handleSearch} videoSearch={videoSearch} buttonText="Search" placeholder="Go for anything..." />
			<Menu darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
		</Navbar>
	);
}
