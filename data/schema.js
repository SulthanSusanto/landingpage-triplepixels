const websiteSchemaJSON = {
	'@type': 'WebSite',
	name: 'Triple Pixels',
	url: 'https://triplepixels.com/',
	potentialAction: {
		'@type': 'SearchAction',
		target: '{search_term_string}',
		'query-input': 'required name=search_term_string',
	},
};

const organizationSchemaJSON = {
	'@type': 'Organization',
	name: 'Triple Pixels',
	url: 'https://triplepixels.com/',
	logo: 'https://triplepixels.com/assets/images/triple-pixels/logo/logo-white-fix.png',
	contactPoint: {
		'@type': 'ContactPoint',
		telephone: '+62-897-7297-873',
		contactType: 'customer service',
		areaServed: 'ID',
		availableLanguage: ['Indonesian', 'en'],
	},
	sameAs: 'https://www.instagram.com/triplepixelsagency/',
};

const personSchemaJSON = {
	'@type': 'Person',
	name: 'Sulthan Susanto',
	url: 'https://www.linkedin.com/in/sulthansusanto',
	image: '',
	sameAs: 'https://www.linkedin.com/in/sulthansusanto',
	jobTitle: 'CEO',
	worksFor: {
		'@type': 'Organization',
		name: 'Triple Pixels',
	},
};
const localBusinessSchemaJSON = {}; // TODO
const FAQSchemaJSON = {}; // TODO
const BreadcrumbSchemaJSON = {}; // TODO

export const schemaJson = {
	'@context': 'https://schema.org',
	'@graph': [websiteSchemaJSON, organizationSchemaJSON, personSchemaJSON],
};
