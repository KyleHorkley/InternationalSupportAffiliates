<?php

/* BEGIN KYLEHORKLEY */

/*function child_theme_enqueue_styles() {
	wp_enqueue_style("parent-style", get_template_directory_uri() . "/style.css");
	wp_enqueue_style("child-style", get_stylesheet_directory_uri() . "/style.css", array("parent-style"));
}

add_action("wp_enqueue_scripts", "child_theme_enqueue_styles");*/

function paypal_iframe() {
	$paypal_id = get_post_meta(get_the_ID(), "PayPal Campaign ID", true);

	return $paypal_id ? "<iframe src=\"https://www.paypal.com/giving/campaigns?campaign_id=$paypal_id\" title=\"PayPal donate campaign card\" frameborder=\"0\" scrolling=\"no\"></iframe>" : "<p>Incorrect campaign ID</p>";
}

function home_button() {
	$button_url = get_post_meta(get_the_ID(), "Home Page Button URL", true);
	$button_url = $button_url ? $button_url : "/projects/";

	return "<div class=\"has-icon wp-block-button\"><a href=\"$button_url\" class=\"wp-block-button__link wp-element-button\"><svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M6,13H14L10.5,16.5L11.92,17.92L17.84,12L11.92,6.08L10.5,7.5L14,11H6V13Z\"/></svg>Learn more...</a></div>";
}

function page_title() {
	$title = get_the_title();

	return $title;
}

function projects() {
	$projects = get_pages(array("child_of" => get_the_ID(), "sort_column" => "menu_order"));
	$html = "<div class=\"projects\">";

	foreach($projects as $project) {
		$page_URL = get_page_link($project->ID);
		$page_title = $project->post_title;
		$page_background = get_post_meta($project->ID, "Project Image", true);
		$html .= "<a href=\"$page_URL\" class=\"project\" style=\"--project-background: url('$page_background');\">$page_title</a>";
	}

	$html .= "</div>";

	return $html;
}

function project_description() {
	$description = get_the_content();
	$description = apply_filters("the_content", $description);

	return $description ? $description : "No description";
}

function project_images() {
	$images = get_post_meta(get_the_ID(), "Project Image", false);
	$html = "";

	if ($images && count($images) > 1) {
		$html .= "<a class=\"scroll-button previous\" onclick=\"previousImage();\"><svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M20,10V14H11L14.5,17.5L12.08,19.92L4.16,12L12.08,4.08L14.5,6.5L11,10H20Z\"/></svg></a>";
	}

	$html .= "<div id=\"projectImages\" class=\"project-images\">";

	if ($images) {
		foreach($images as $image) {
			$html .= "<img src=\"$image\" alt=\"\" draggable=\"false\" class=\"project-image\"/>";
		}
	}

	else {
		$html .= "<p>No images found</p>";
	}

	$html .= "</div>";

	if ($images && count($images) > 1) {
		$html .= "<a class=\"scroll-button next\" onclick=\"nextImage();\"><svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M4,10V14H13L9.5,17.5L11.92,19.92L19.84,12L11.92,4.08L9.5,6.5L13,10H4Z\"/></svg></a>";
	}

	return $html;
}

add_shortcode("paypal_iframe", "paypal_iframe");
add_shortcode("home_button", "home_button");
add_shortcode("page_title", "page_title");
add_shortcode("projects", "projects");
add_shortcode("project_description", "project_description");
add_shortcode("project_images", "project_images");

/* END KYLEHORKLEY */
