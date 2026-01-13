import 'jarallax/dist/jarallax.min.css';
import 'swiper/css';
import 'swiper/css/effect-fade';
import '../public/assets/css/styles.css';

import 'photoswipe/dist/photoswipe.css';

import { defaultMetadata } from '@/data/metadata';
import { schemaJson } from '@/data/schema';
import GTMBody from '@/scripts/GTMBody';
import GTMDataLayer from '@/scripts/GTMDataLayer';
import GTMHead from '@/scripts/GTMHead';
import SchemaJson from '@/scripts/SchemaJson';
import 'tippy.js/dist/tippy.css';
import SiteScript from '../scripts/SiteScript';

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
				<GTMHead />
				<SchemaJson>{schemaJson}</SchemaJson>
			</head>
			<body className="appear-animate body">
				<GTMBody />
				<SiteScript>{children}</SiteScript>
				<GTMDataLayer />
			</body>
		</html>
	);
}
