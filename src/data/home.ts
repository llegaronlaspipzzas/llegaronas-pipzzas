import heroImage from '../assets/images/home/hero/wood-fired-neapolitan-pizza.jpg';

export const site = {
	name: '¡Llegaron las pipzzas!',
	tagline: 'Tradición Napolitana a la leña directamente en tu mesa.',
	description:
		'Una landing page oscura y artesanal para una pizzería napolitana, organizada por página, sección y componente.',
	navLinks: [
		{ label: 'Proceso', href: '#proceso' },
		{ label: 'Menú', href: '#menu' },
		{ label: 'Nosotros', href: '#nosotros' },
		{ label: 'Feedback', href: '/feedback/' },
	],
} as const;

export const images = [
	{
		id: 'hero',
		section: 'Hero',
		target: '/src/assets/images/home/hero/wood-fired-neapolitan-pizza.jpg',
		current: heroImage.src,
		alt: 'Wood fired neapolitan pizza in oven',
	},
	{
		id: 'about',
		section: 'Nosotros',
		target: '/src/assets/images/home/about/master-pizza-maker.jpg',
		current: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjteDpfVLZZcYMUeZcngrGYXx6npaj8TCKkCvKK_4r70QmgVmKXX_c1S004ZfPypEBiJZj5r9dPx8cV9DUldfgmrV836h8Plioi9I6R4zRFjEGg0Cis3MR7_y2SAWLoYIxCyqtNnIb_Nd1IPz8V4rEZNRK51tzVP4RisKCKwcejqFczHpcxclitSiTEFaP8j0O_e8qPpHNQuoNO4HnTBq8AtcyezYqFgS1l-vT5Dm3XjkI2oipAn5pTjmTT6fklwde75UutaS-9w',
		alt: 'A portrait of a master pizza maker with flour-dusted hands stretching a round of dough.',
	},
] as const;

export const processFeatures = [
	{
		icon: 'bakery_dining',
		title: 'Masa Madre',
		description:
			'Fermentación natural de 48 horas para una digestión ligera y un sabor profundo y complejo.',
	},
	{
		icon: 'potted_plant',
		title: 'Ingredientes Premium',
		description:
			'Tomates San Marzano DOP, Mozzarella di Bufala y aceite de oliva extra virgen prensado en frío.',
	},
	{
		icon: 'fireplace',
		title: 'Horno de Piedra',
		description:
			'Cocción a 450°C en horno de leña, logrando ese borde alvéolado y ligeramente quemado tan característico.',
	},
] as const;

export const storyStats = [
	{ value: '10+', label: 'Años de Tradición' },
	{ value: '450°C', label: 'Temperatura Ideal' },
] as const;
