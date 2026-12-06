import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Кафе «Централ Парк» — Волковыск',
		short_name: 'Централ Парк',
		description: 'Еда, путешествия и события города в Городском парке Волковыска.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#f4f1e9',
		theme_color: '#203327',
		icons: [
			{src: '/icon.svg', sizes: 'any', type: 'image/svg+xml'},
			{src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png'},
			{src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png'},
		],
	};
}
