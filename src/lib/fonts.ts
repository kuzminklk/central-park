import {Manrope, Playfair_Display} from 'next/font/google';

export const playfair = Playfair_Display({
	subsets: ['latin', 'cyrillic'],
	weight: ['500', '600', '700'],
	style: ['normal', 'italic'],
	variable: '--font-serif',
	display: 'swap',
});

export const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-sans',
	display: 'swap',
});

export const fontVariables = `${playfair.variable} ${manrope.variable}`;
