const categories = [
	{
		id: 1,
		name: 'Двигатель',
		icon: '🔧',
		slug: 'engine',
		popular: true,
		count: 0,
		image: '🏗️' // временная заглушка
	},
	{
		id: 2,
		name: 'Трансмиссия',
		icon: '⚙️',
		slug: 'transmission',
		popular: true,
		count: 0,
		image: '🔩' // временная заглушка
	},
	{
		id: 3,
		name: 'Гидравлика',
		icon: '💧',
		slug: 'hydraulics',
		popular: true,
		count: 0,
		image: '🔄' // временная заглушка
	},
	{
		id: 5,
		name: 'Ходовая часть',
		icon: '🛞',
		slug: 'chassis',
		popular: true,
		count: 0,
		image: '⚙️' // временная заглушка
	},
	{
		id: 4,
		name: 'Электрика',
		icon: '⚡',
		slug: 'electrics',
		popular: false,
		count: 0
	},
	{
		id: 6,
		name: 'Смазочные материалы',
		icon: '🛢️',
		slug: 'lubricants',
		popular: false,
		count: 0
	},
	{
		id: 7,
		name: 'Фильтры',
		icon: '🔍',
		slug: 'filters',
		popular: false,
		count: 0
	},
	{
		id: 8,
		name: 'Ремни и цепи',
		icon: '⛓️',
		slug: 'belts',
		popular: false,
		count: 0
	},
	{
		id: 9,
		name: 'Тормозная система',
		icon: '🛑',
		slug: 'brakes',
		popular: false,
		count: 0
	},
	{
		id: 10,
		name: 'Рулевое управление',
		icon: '🎯',
		slug: 'steering',
		popular: false,
		count: 0
	},
	{
		id: 11,
		name: 'Охлаждение',
		icon: '❄️',
		slug: 'cooling',
		popular: false,
		count: 0
	},
	{
		id: 12,
		name: 'Выхлопная система',
		icon: '💨',
		slug: 'exhaust',
		popular: false,
		count: 0
	}
];

// Функция для получения популярных категорий
export const getPopularCategories = () => {
	return categories.filter(category => category.popular === true);
};

// Функция для получения категории по slug
export const getCategoryBySlug = (slug) => {
	return categories.find(category => category.slug === slug);
};

// Функция для получения всех категорий
export const getAllCategories = () => {
	return categories;
};

export default categories;