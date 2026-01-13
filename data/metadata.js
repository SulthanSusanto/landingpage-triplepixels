import { BASE_URL } from '@/config';

export const defaultMetadata = {
	title: {
		template: '%s | Triple Pixels',
		default: 'Triple Pixels | Bali Based Digital Marketing Agency',
	},
	description: 'Lorem ipsum', // TODO
	applicationName: 'Triple Pixels Website',
	referrer: 'origin-when-cross-origin',
	keywords: [
		'Business Scaling',
		'Digital Marketing',
		'Agency',
		'Website Development',
	], // TODO
	authors: [{ name: 'Sulthan Susanto' }],
	category: 'technology',
	creator: 'Sulthan Susanto',
	publisher: 'Triple Pixels',
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: BASE_URL,
	alternates: {
		canonical: BASE_URL,
		languages: {
			'en-US': BASE_URL,
		},
	},
	openGraph: {
		title: 'Triple Pixels | Bali Based Digital Marketing Agency',
		description: 'Lorem Ipsum',
		url: BASE_URL,
		siteName: 'Triple Pixels',
		images: [
			// {
			// 	url: 'https://nextjs.org/og.png', // Must be an absolute URL
			// 	width: 800,
			// 	height: 600,
			// },
		],
		videos: [
			// {
			// 	url: 'https://nextjs.org/video.mp4', // Must be an absolute URL
			// 	width: 800,
			// 	height: 600,
			// },
		],
		audio: [
			// {
			// 	url: 'https://nextjs.org/audio.mp3', // Must be an absolute URL
			// },
		],
		locale: 'en_US',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Triple Pixels',
		description: 'Lorem Ipsum',
		// siteId: '1467726470533754880',
		// creator: '@nextjs',
		// creatorId: '1467726470533754880',
		// images: ['https://nextjs.org/og.png'], // Must be an absolute URL
	},
};
