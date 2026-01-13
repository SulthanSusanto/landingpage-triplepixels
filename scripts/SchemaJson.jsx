import Script from 'next/script';

function SchemaJson({ children = {} }) {
	return <Script type="application/ld+json">{JSON.stringify(children)}</Script>;
}

export default SchemaJson;
