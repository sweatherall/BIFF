import { browser } from '$app/environment';
// import MobileSwipeMenu from 'mobile-swipe-menu';

export const prerender = true;
// export const trailingSlash = 'always';

if (browser) {
	// Code that uses document
	const toggleOpen = document.querySelector('.mobileMenuButton');
	const toggleClose = document.querySelector('.closeMenuButton');
	const mobileMenu = document.querySelector('.mobileMenu');
	const backdrop = document.querySelector('.backdrop');
	const mobileMenuListItems = document.querySelectorAll('.mobileMenuList > a');

	// Listen for click event on toggleOpen var
	toggleOpen?.addEventListener(
		'click',
		function () {
			mobileMenu?.classList.toggle('show');
		},
		false
	);

	// Listen for click event on toggleClose var
	toggleClose?.addEventListener(
		'click',
		function () {
			mobileMenu?.classList.toggle('show');
		},
		false
	);

	// Listen for click event on backdrop var
	backdrop?.addEventListener(
		'click',
		function () {
			// TODO: if menu is open, close it.
			mobileMenu?.classList.toggle('show');
		},
		false
	);

	// Listen for click event on mobile list items
	for (let i = 0; i < mobileMenuListItems.length; i++) {
		mobileMenuListItems[i]?.addEventListener(
			'click',
			function () {
				// TODO: if menu is open, close it.
				mobileMenu?.classList.toggle('show');
			},
			false
		);
	}
}
