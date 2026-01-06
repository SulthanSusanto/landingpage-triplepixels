import { BASE_URL, pages } from '@/config';
import { combineUrl } from '@/utlis/text';

export default function sitemap() {
	return pages.map((page) => {
		return {
			url: combineUrl(BASE_URL, page),
			lastModified: new Date(),
		};
	});
}
