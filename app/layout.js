import 'jarallax/dist/jarallax.min.css';
import 'swiper/css';
import 'swiper/css/effect-fade';
import '../public/assets/css/styles.css';

import 'photoswipe/dist/photoswipe.css';

import { BASE_URL } from '@/config';
import Script from 'next/script';
import 'tippy.js/dist/tippy.css';
import SiteScript from './SiteScript';
import { defaultMetadata } from '@/data/metadata';

/** Written by Greg Titan */
export const metadata =defaultMetadata

export default function RootLayout({ children }) {
	// const path = usePathname();
	// const router = useRouter();

	// useEffect(() => {
	// 	if (path === '/audit') return;
	// 	init_wow();
	// 	parallaxMouseMovement();
	// 	var mainNav = document.querySelector('.main-nav');
	// 	if (mainNav?.classList.contains('transparent')) {
	// 		mainNav.classList.add('js-transparent');
	// 	} else if (!mainNav?.classList?.contains('dark')) {
	// 		mainNav?.classList.add('js-no-transparent-white');
	// 	}

	// 	window.addEventListener('scroll', headerChangeOnScroll);
	// 	parallaxScroll();
	// 	return () => {
	// 		window.removeEventListener('scroll', headerChangeOnScroll);
	// 	};
	// }, [path, router]);

	// useEffect(() => {
	// 	if (typeof window !== 'undefined') {
	// 		// Import the script only on the client side
	// 		import('bootstrap/dist/js/bootstrap.esm').then(() => {
	// 			// Module is imported, you can access any exported functionality if
	// 		});
	// 	}
	// }, []);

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
			</head>
			<body className="appear-animate body">
				<SiteScript>{children}</SiteScript>
			</body>
		</html>
	);
}
