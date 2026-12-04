<?php
/**
 * Valerio Parrucchiere Maschile — Standalone React/Vite WordPress Theme
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Theme supports
 */
function valerio_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'html5', array( 'script', 'style', 'search-form', 'gallery', 'caption' ) );
}
add_action( 'after_setup_theme', 'valerio_theme_setup' );

/**
 * Enqueue Google Fonts + Vite production assets from manifest.json
 */
function valerio_enqueue_assets() {
	$theme_dir = get_template_directory();
	$theme_uri = get_template_directory_uri();

	// Google Fonts: Plus Jakarta Sans, Inter, JetBrains Mono
	wp_enqueue_style(
		'valerio-google-fonts',
		'https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap',
		array(),
		null
	);

	// Locate Vite manifest (Vite 5/6 writes dist/.vite/manifest.json)
	$manifest_path = $theme_dir . '/dist/.vite/manifest.json';
	if ( ! file_exists( $manifest_path ) ) {
		$manifest_path = $theme_dir . '/dist/manifest.json';
	}

	if ( ! file_exists( $manifest_path ) ) {
		return;
	}

	$manifest = json_decode( file_get_contents( $manifest_path ), true );
	if ( ! is_array( $manifest ) ) {
		return;
	}

	$entry = null;
	if ( isset( $manifest['index.html'] ) ) {
		$entry = $manifest['index.html'];
	} else {
		foreach ( $manifest as $item ) {
			if ( ! empty( $item['isEntry'] ) ) {
				$entry = $item;
				break;
			}
		}
	}

	if ( ! $entry ) {
		return;
	}

	// Enqueue compiled Tailwind CSS files
	if ( ! empty( $entry['css'] ) && is_array( $entry['css'] ) ) {
		foreach ( $entry['css'] as $index => $css_file ) {
			wp_enqueue_style(
				'valerio-app-style-' . $index,
				$theme_uri . '/dist/' . ltrim( $css_file, '/' ),
				array( 'valerio-google-fonts' ),
				null
			);
		}
	}

	// Enqueue compiled React + Framer Motion JS module
	if ( ! empty( $entry['file'] ) ) {
		wp_enqueue_script(
			'valerio-app-script',
			$theme_uri . '/dist/' . ltrim( $entry['file'], '/' ),
			array(),
			null,
			true
		);

		$config = array(
			'themeUrl' => $theme_uri . '/dist',
			'siteUrl'  => home_url( '/' ),
		);

		wp_add_inline_script(
			'valerio-app-script',
			'window.VALERIO_WP_CONFIG = ' . wp_json_encode( $config ) . ';',
			'before'
		);
	}
}
add_action( 'wp_enqueue_scripts', 'valerio_enqueue_assets' );

/**
 * Add type="module" to Vite's entry script tag
 */
function valerio_script_type_module( $tag, $handle, $src ) {
	if ( 'valerio-app-script' === $handle ) {
		return '<script type="module" crossorigin src="' . esc_url( $src ) . '"></script>' . "\n";
	}
	return $tag;
}
add_filter( 'script_loader_tag', 'valerio_script_type_module', 10, 3 );

/**
 * Output local SEO meta tags, OpenGraph, favicon, and JSON-LD HairSalon schema
 */
function valerio_head_seo_and_schema() {
	?>
	<meta name="description" content="Valerio Parrucchiere Maschile in Corso della Giovecca 185/B a Ferrara: taglio uomo a forbice e macchinetta, barba con panno caldo, rasatura tradizionale e taglio bimbo. Valutazione 4,7/5 su Google. Tel. 0532 247321." />
	<meta name="theme-color" content="#121211" />
	<meta name="geo.region" content="IT-FE" />
	<meta name="geo.placename" content="Ferrara" />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="it_IT" />
	<meta property="og:site_name" content="Valerio Parrucchiere Maschile" />
	<meta property="og:title" content="Valerio Parrucchiere Maschile | Taglio Uomo e Barba a Ferrara" />
	<meta property="og:description" content="Taglio uomo, barba con panno caldo e rasatura tradizionale in Corso della Giovecca 185/B a Ferrara — Tel. 0532 247321." />
	<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23121211'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='700' font-size='32' fill='%239E7240'%3EV%3C/text%3E%3C/svg%3E" />
	<script type="application/ld+json">
	{
		"@context": "https://schema.org",
		"@type": "HairSalon",
		"name": "Valerio Parrucchiere Maschile",
		"description": "Parrucchiere maschile a Ferrara in Corso della Giovecca 185/B: taglio uomo a forbice e macchinetta, barba con panno caldo, rasatura tradizionale e taglio bambino.",
		"telephone": "+39 0532 247321",
		"priceRange": "€€",
		"paymentAccepted": "Cash, Credit Card, Debit Card, NFC Mobile Payments",
		"address": {
			"@type": "PostalAddress",
			"streetAddress": "Corso della Giovecca, 185/B",
			"addressLocality": "Ferrara",
			"addressRegion": "FE",
			"postalCode": "44121",
			"addressCountry": "IT"
		},
		"openingHoursSpecification": [
			{
				"@type": "OpeningHoursSpecification",
				"dayOfWeek": ["Tuesday", "Wednesday", "Friday"],
				"opens": "08:30",
				"closes": "19:00"
			},
			{
				"@type": "OpeningHoursSpecification",
				"dayOfWeek": "Thursday",
				"opens": "08:30",
				"closes": "12:30"
			},
			{
				"@type": "OpeningHoursSpecification",
				"dayOfWeek": "Thursday",
				"opens": "15:00",
				"closes": "19:00"
			},
			{
				"@type": "OpeningHoursSpecification",
				"dayOfWeek": "Saturday",
				"opens": "08:30",
				"closes": "16:30"
			}
		],
		"aggregateRating": {
			"@type": "AggregateRating",
			"ratingValue": "4.7",
			"reviewCount": "45"
		}
	}
	</script>
	<?php if ( is_admin_bar_showing() ) : ?>
	<style>
		header.sticky { top: 32px; }
		@media screen and (max-width: 782px) {
			header.sticky { top: 46px; }
		}
	</style>
	<?php endif; ?>
	<?php
}
add_action( 'wp_head', 'valerio_head_seo_and_schema', 5 );
