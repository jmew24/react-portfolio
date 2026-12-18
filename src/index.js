import { createRoot } from 'react-dom/client';

import App from './App';

function clearPreviousSiteCache() {
	if ('serviceWorker' in navigator) {
		navigator.serviceWorker.getRegistrations().then((registrations) => {
			registrations.forEach((registration) => {
				registration.unregister();
			});
		});
	}

	if ('caches' in window) {
		caches.keys().then((keys) => {
			keys.forEach((key) => {
				caches.delete(key);
			});
		});
	}
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
clearPreviousSiteCache();
