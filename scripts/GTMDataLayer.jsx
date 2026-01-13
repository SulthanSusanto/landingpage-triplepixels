'use client';
import { useEffect } from 'react';

function GTMDataLayer() {
	useEffect(() => {
		const handler = (e) => {
			const target = e.target;
			if (!target) return;

			const el = target.closest('[data-track]');
			if (!el) return;

			window.dataLayer = window.dataLayer || [];

			const type = el.dataset.type;
			if (!type) return;

			const data = {
				event: `${type}_click`,
			};

			data[`${type}_name`] = el.getAttribute('data-track') || '';

			window.dataLayer.push(data);
		};

		document.addEventListener('click', handler);

		return () => {
			document.removeEventListener('click', handler);
		};
	}, []);

	return null;
}

export default GTMDataLayer;
