/**
 * Temporary, need to fix the url of porfolio first
 */
import { BASE_URL } from '@/config';
import { portfolios3 } from '@/data/portfolio';
import { combineUrl } from '@/utlis/text';

export default function sitemap() {
	return portfolios3.map((page) => {
		return {
			url: combineUrl(BASE_URL, 'portfolio', page.id),
			lastModified: new Date(),
		};
	});
}
