
import root from '../root.js';
import { set_building, set_prerendering } from '$app/env/internal';
import { set_assets } from '$app/paths/internal/server';
import { set_manifest, set_read_implementation } from '__sveltekit/server';
import { set_private_env, set_public_env } from '../../../node_modules/@sveltejs/kit/src/runtime/shared-server.js';
import error from '../shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	async: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_check_origin: true,
	csrf_trusted_origins: [],
	embedded: false,
	env_public_prefix: 'PUBLIC_',
	env_private_prefix: '',
	hash_routing: false,
	hooks: null, // added lazily, via `get_hooks`
	preload_strategy: "modulepreload",
	root,
	service_worker: false,
	service_worker_options: undefined,
	server_error_boundaries: false,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\n<html lang=\"en\">\n\n<head>\n\t<meta charset=\"utf-8\" />\n\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n\n\t<!-- Primary SEO -->\n\t<title>The Black Gift Box | Private Concierge & Lifestyle Management in Lagos</title>\n\t<meta name=\"description\"\n\t\tcontent=\"Private concierge and lifestyle management in Lagos for individuals, families, executives and organisations. Travel, residence, experiences, corporate support and more.\" />\n\t<meta name=\"keywords\"\n\t\tcontent=\"The Black Gift Box, private concierge Lagos, concierge service Nigeria, lifestyle management, personal concierge, corporate concierge, travel arrangements, estate management, executive support, family office support\" />\n\t<meta name=\"author\" content=\"The Black Gift Box\" />\n\t<meta name=\"robots\" content=\"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1\" />\n\t<link rel=\"canonical\" href=\"https://theblackgiftbox.com/\" />\n\n\t<!-- Theme -->\n\t<meta name=\"theme-color\" content=\"#24231f\" />\n\t<meta name=\"color-scheme\" content=\"light\" />\n\n\t<!-- Favicon -->\n\t<link rel=\"icon\" href=\"" + assets + "/favicon.ico\" />\n\t<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"" + assets + "/favicon-32x32.png\" />\n\t<link rel=\"icon\" type=\"image/png\" sizes=\"16x16\" href=\"" + assets + "/favicon-16x16.png\" />\n\t<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"" + assets + "/apple-touch-icon.png\" />\n\t<link rel=\"manifest\" href=\"" + assets + "/site.webmanifest\" />\n\n\t<!-- Fonts -->\n\t<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n\t<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n\t<link\n\t\thref=\"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=Inter:wght@400&display=swap\"\n\t\trel=\"stylesheet\" />\n\n\t<!-- Open Graph / Facebook / WhatsApp -->\n\t<meta property=\"og:type\" content=\"website\" />\n\t<meta property=\"og:site_name\" content=\"The Black Gift Box\" />\n\t<meta property=\"og:title\" content=\"The Black Gift Box | Life, without the complications\" />\n\t<meta property=\"og:description\"\n\t\tcontent=\"A private concierge and lifestyle management partner in Lagos. The details are ours. The freedom is yours.\" />\n\t<meta property=\"og:url\" content=\"https://theblackgiftbox.com/\" />\n\t<meta property=\"og:locale\" content=\"en_NG\" />\n\t<meta property=\"og:image\" content=\"https://res.cloudinary.com/du8ocxxu1/image/upload/v1798530049/Welcome_c3sosm.png\" />\n\t<meta property=\"og:image:alt\" content=\"The Black Gift Box private concierge\" />\n\n\t<!-- X / Twitter -->\n\t<meta name=\"twitter:card\" content=\"summary_large_image\" />\n\t<meta name=\"twitter:title\" content=\"The Black Gift Box | Life, without the complications\" />\n\t<meta name=\"twitter:description\"\n\t\tcontent=\"Private concierge and lifestyle management in Lagos, Nigeria.\" />\n\t<meta name=\"twitter:image\" content=\"https://res.cloudinary.com/du8ocxxu1/image/upload/v1798530049/Welcome_c3sosm.png\" />\n\t<meta name=\"twitter:image:alt\" content=\"The Black Gift Box private concierge\" />\n\n\t<!-- Structured data / AEO -->\n\t<script type=\"application/ld+json\">\n\t\t{\n\t\t\t\"@context\": \"https://schema.org\",\n\t\t\t\"@graph\": [\n\t\t\t\t{\n\t\t\t\t\t\"@type\": \"ProfessionalService\",\n\t\t\t\t\t\"@id\": \"https://theblackgiftbox.com/#organization\",\n\t\t\t\t\t\"name\": \"The Black Gift Box\",\n\t\t\t\t\t\"url\": \"https://theblackgiftbox.com/\",\n\t\t\t\t\t\"image\": \"https://res.cloudinary.com/du8ocxxu1/image/upload/v1798530049/Welcome_c3sosm.png\",\n\t\t\t\t\t\"slogan\": \"Discretion in every detail.\",\n\t\t\t\t\t\"description\": \"A Nigerian-founded private concierge and lifestyle management company headquartered in Lagos, serving Nigerian and international clients.\",\n\t\t\t\t\t\"address\": {\n\t\t\t\t\t\t\"@type\": \"PostalAddress\",\n\t\t\t\t\t\t\"addressLocality\": \"Lagos\",\n\t\t\t\t\t\t\"addressCountry\": \"NG\"\n\t\t\t\t\t},\n\t\t\t\t\t\"hasOfferCatalog\": {\n\t\t\t\t\t\t\"@type\": \"OfferCatalog\",\n\t\t\t\t\t\t\"name\": \"Concierge services\",\n\t\t\t\t\t\t\"itemListElement\": [\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Travel & Global Mobility\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Lifestyle & Personal Management\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Residence & Estate Management\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Health & Wellbeing\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Mobility & Transportation\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Experiences & Entertainment\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Executive & Family Office Support\" } },\n\t\t\t\t\t\t\t{ \"@type\": \"Offer\", \"itemOffered\": { \"@type\": \"Service\", \"name\": \"Bespoke & Special Requests\" } }\n\t\t\t\t\t\t]\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\t\"@type\": \"WebSite\",\n\t\t\t\t\t\"@id\": \"https://theblackgiftbox.com/#website\",\n\t\t\t\t\t\"url\": \"https://theblackgiftbox.com/\",\n\t\t\t\t\t\"name\": \"The Black Gift Box\",\n\t\t\t\t\t\"publisher\": { \"@id\": \"https://theblackgiftbox.com/#organization\" },\n\t\t\t\t\t\"inLanguage\": \"en\"\n\t\t\t\t}\n\t\t\t]\n\t\t}\n\t</script>\n\n\t" + head + "\n</head>\n\n<body data-sveltekit-preload-data=\"hover\">\n\t<div style=\"display: contents\">" + body + "</div>\n</body>\n\n</html>",
		error
	},
	version_hash: "1esblx1"
};

export async function get_hooks() {
	let handle;
	let handleFetch;
	let handleError;
	let handleValidationError;
	let init;
	

	let reroute;
	let transport;
	

	return {
		handle,
		handleFetch,
		handleError,
		handleValidationError,
		init,
		reroute,
		transport
	};
}

export { set_assets, set_building, set_manifest, set_prerendering, set_private_env, set_public_env, set_read_implementation };
