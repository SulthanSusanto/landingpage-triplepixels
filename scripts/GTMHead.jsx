import Script from 'next/script';

/**
 * Google Tag Manager Script on head
 * @returns JSX
 */
function GTMHead() {
	return (
		<Script id="gtm-init">
			{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MST2H4LP');`}
		</Script>
	);
}

export default GTMHead;
