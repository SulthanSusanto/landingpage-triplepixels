export function combineUrl(domain, ...paths) {
	if (!domain) {
		throw new Error('Domain is required');
	}

	const trimmedDomain = domain.replace(/\/+$/, '');

	const trimmedPaths = paths
		.filter((p) => p != null && p !== '')
		.map((p) => p.toString().replace(/^\/+|\/+$/g, ''));

	return [trimmedDomain, ...trimmedPaths].join('/');
}
