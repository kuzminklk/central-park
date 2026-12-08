import {PREFERS_DARK_QUERY, THEME_STORAGE_KEY} from './theme';

/**
 * Inline no-flash theme script rendered inside `<head>`.
 *
 * Sets `data-theme` (`light` | `dark`) and `color-scheme` synchronously before
 * first paint from `localStorage` or the visitor's OS preference.
 */
const script = `(function(){var root=document.documentElement;var theme='light';try{var stored=window.localStorage.getItem(${JSON.stringify(
	THEME_STORAGE_KEY,
)});if(stored==='light'||stored==='dark'){theme=stored;}else if(window.matchMedia&&window.matchMedia(${JSON.stringify(
	PREFERS_DARK_QUERY,
)}).matches){theme='dark';}}catch(e){}root.dataset.theme=theme;root.style.colorScheme=theme;})();`;

const criticalCanvasCss =
	"html{background-color:#f4f1e9}html[data-theme='dark']{background-color:#0f1913}@media(prefers-color-scheme:dark){html:not([data-theme='light']){background-color:#0f1913}}";

export function ThemeScript() {
	return (
		<>
			<style dangerouslySetInnerHTML={{__html: criticalCanvasCss}} />
			<script dangerouslySetInnerHTML={{__html: script}} />
		</>
	);
}
