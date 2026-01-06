export default function robots() {
	return {
		rules: {
			userAgent: '*',
			allow: '/',
			disallow: ['/api/'],
		},
		sitemap: 'https://triplepixels.com/sitemap.xml',
	};
}
