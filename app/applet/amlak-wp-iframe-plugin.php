<?php
/**
 * Plugin Name: Amlak - Owners Association Portal (Iframe Version)
 * Description: Embeds the Amlak portal into your WordPress site using an iframe.
 * Version: 1.0.0
 * Author: AI Studio
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

function amlak_portal_iframe_shortcode() {
    // Replace this URL with your actual deployed app URL if needed
    $app_url = 'https://ais-pre-sle7vfe5ghguus7tusskon-16879878394.europe-west2.run.app';
    
    return '<div class="amlak-portal-container" style="width: 100%; height: 800px; overflow: hidden; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
        <iframe src="' . esc_url($app_url) . '" style="width: 100%; height: 100%; border: none;"></iframe>
    </div>';
}
add_shortcode( 'amlak_portal_iframe', 'amlak_portal_iframe_shortcode' );
