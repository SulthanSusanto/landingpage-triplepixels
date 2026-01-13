'use client';
import { headerChangeOnScroll } from '@/utlis/changeHeaderOnScroll';
import { init_wow } from '@/utlis/initWowjs';
import { parallaxMouseMovement, parallaxScroll } from '@/utlis/parallax';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

function SiteScript({ children }) {
	const path = usePathname();
	const router = useRouter();

	useEffect(() => {
		if (path === '/audit') return;
		init_wow();
		parallaxMouseMovement();
		var mainNav = document.querySelector('.main-nav');
		if (mainNav?.classList.contains('transparent')) {
			mainNav.classList.add('js-transparent');
		} else if (!mainNav?.classList?.contains('dark')) {
			mainNav?.classList.add('js-no-transparent-white');
		}

		window.addEventListener('scroll', headerChangeOnScroll);
		parallaxScroll();
		return () => {
			window.removeEventListener('scroll', headerChangeOnScroll);
		};
	}, [path, router]);

	useEffect(() => {
		if (typeof window !== 'undefined') {
			// Import the script only on the client side
			import('bootstrap/dist/js/bootstrap.esm').then(() => {
				// Module is imported, you can access any exported functionality if
			});
		}
	}, []);
	return <>{children}</>;
}

export default SiteScript;
