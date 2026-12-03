<?php
/**
 * Main template file — mounts the React single-page application
 */
?><!doctype html>
<html <?php language_attributes(); ?> class="scroll-smooth">
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-white text-[#111315] antialiased' ); ?>>
	<?php wp_body_open(); ?>
	<div id="root"></div>
	<?php wp_footer(); ?>
</body>
</html>
