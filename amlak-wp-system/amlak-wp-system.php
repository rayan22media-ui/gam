<?php
/**
 * Plugin Name: Amlak System
 * Description: نظام أملاك التفاعلي لإدارة المجمعات السكنية، مبني باستخدام React.
 * Version: 1.0.0
 * Author: AI Studio
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

// Register the shortcode to display the app
function amlak_system_shortcode() {
    $js_file = plugin_dir_url(__FILE__) . 'dist/assets/index.js';
    $css_file = plugin_dir_url(__FILE__) . 'dist/assets/index.css';
    
    // Enqueue the compiled Tailwind CSS
    wp_enqueue_style('amlak-system-css', $css_file, array(), '1.0.0');
    
    // Enqueue the compiled React JS
    wp_enqueue_script('amlak-system-js', $js_file, array(), '1.0.0', true);

    return '<div id="amlak-system-root" style="min-height: 500px;">جاري تحميل نظام أملاك...</div>';
}
add_shortcode('amlak_system', 'amlak_system_shortcode');

// Vite builds ES modules, so we must add type="module" to the script tag
function amlak_system_add_module_type($tag, $handle, $src) {
    if ('amlak-system-js' === $handle) {
        $tag = '<script type="module" src="' . esc_url($src) . '"></script>';
    }
    return $tag;
}
add_filter('script_loader_tag', 'amlak_system_add_module_type', 10, 3);
