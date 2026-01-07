import 'jarallax/dist/jarallax.min.css';
import 'swiper/css';
import 'swiper/css/effect-fade';
import '../public/assets/css/styles.css';

import 'photoswipe/dist/photoswipe.css';

import { defaultMetadata } from '@/data/metadata';
import { schemaJson } from '@/data/schema';
import Script from 'next/script';
import 'tippy.js/dist/tippy.css';
import SiteScript from './SiteScript';

/** Written by Greg Titan */
export const metadata = defaultMetadata;

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="no-mobile no-touch" suppressHydrationWarning>
			<head>
				<link
					href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap"
					rel="stylesheet"
				/>
				<link
					href="https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500&family=Poppins&display=swap"
					rel="stylesheet"
				/>
				<Script
					async
					src="https://www.googletagmanager.com/gtag/js?id=G-Q6RVD7TD0Z"
				></Script>
				<Script id="gtag-init" strategy="afterInteractive">
					{`window.dataLayer = window.dataLayer || []; function gtag()
          {dataLayer.push(arguments)}
          gtag('js', new Date()); gtag('config', 'G-Q6RVD7TD0Z');`}
				</Script>

				<Script type="application/ld+json">{JSON.stringify(schemaJson)}</Script>
			</head>
			<body className="appear-animate body">
				<SiteScript>{children}</SiteScript>
			</body>
		</html>
	);
}
