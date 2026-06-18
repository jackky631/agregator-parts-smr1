const products = [
	{
		id: 1,
		sku: 'DT-ENG-001', // Артикул товара (уникальный)
		name: 'Двигатель Caterpillar C9',
		description: 'Мощный двигатель для буровых установок. Объём 8.8 л, мощность 350 л.с. Надёжный и проверенный временем агрегат.',
		image: '🔧',
		category: 'engine',
		manufacturer: 'Caterpillar',
		model: 'C9',
		specs: {
			power: '350 л.с.',
			volume: '8.8 л',
			cylinders: '6',
			fuel: 'дизель'
		},
		// Продавцы - массив
		sellers: [
			{
				id: 101,
				name: 'ООО "СпецТехСнаб"',
				city: 'Москва',
				price: 450000,
				oldPrice: 520000,
				stock: 5, // количество на складе
				rating: 4.8,
				isVerified: true,
				deliveryDays: 3,
				minOrder: 1,
				reviews: 156
			},
			{
				id: 102,
				name: 'ИП Иванов А.А.',
				city: 'Санкт-Петербург',
				price: 430000,
				oldPrice: null,
				stock: 3,
				rating: 4.2,
				isVerified: false,
				deliveryDays: 5,
				minOrder: 1,
				reviews: 43
			},
			{
				id: 103,
				name: 'ООО "ТехноТрейд"',
				city: 'Новосибирск',
				price: 470000,
				oldPrice: null,
				stock: 0, // нет в наличии
				rating: 4.5,
				isVerified: true,
				deliveryDays: 7,
				minOrder: 2,
				reviews: 89
			}
		]
	},
	{
		id: 2,
		sku: 'DT-TRN-002',
		name: 'Трансмиссия Allison 3000',
		description: 'Гидромеханическая трансмиссия для спецтехники. Отличная надёжность и плавность переключения.',
		image: '⚙️',
		category: 'transmission',
		manufacturer: 'Allison',
		model: '3000',
		specs: {
			type: 'гидромеханическая',
			gears: '6',
			torque: '1200 Нм'
		},
		sellers: [
			{
				id: 201,
				name: 'ООО "СпецТехСнаб"',
				city: 'Москва',
				price: 320000,
				oldPrice: null,
				stock: 4,
				rating: 4.8,
				isVerified: true,
				deliveryDays: 4,
				minOrder: 1,
				reviews: 78
			},
			{
				id: 202,
				name: 'ООО "ТрансМотор"',
				city: 'Екатеринбург',
				price: 305000,
				oldPrice: 340000,
				stock: 6,
				rating: 4.6,
				isVerified: true,
				deliveryDays: 6,
				minOrder: 1,
				reviews: 112
			}
		]
	},
	{
		id: 3,
		sku: 'DT-HYD-003',
		name: 'Гидронасос Rexroth A4VG',
		description: 'Высокопроизводительный гидронасос для систем ГНБ. Немецкое качество и надёжность.',
		image: '💧',
		category: 'hydraulics',
		manufacturer: 'Rexroth',
		model: 'A4VG',
		specs: {
			type: 'аксиально-поршневой',
			pressure: '400 бар',
			flow: '180 л/мин'
		},
		sellers: [
			{
				id: 301,
				name: 'ООО "ГидроСервис"',
				city: 'Москва',
				price: 180000,
				oldPrice: 210000,
				stock: 8,
				rating: 4.7,
				isVerified: true,
				deliveryDays: 3,
				minOrder: 1,
				reviews: 234
			},
			{
				id: 302,
				name: 'ИП Петров С.В.',
				city: 'Казань',
				price: 165000,
				oldPrice: null,
				stock: 2,
				rating: 4.0,
				isVerified: false,
				deliveryDays: 7,
				minOrder: 2,
				reviews: 28
			}
		]
	}
];

// ============================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================

// Получить все товары
export const getAllProducts = () => products;

// Получить товар по ID
export const getProductById = (id) => products.find(p => p.id === id);

// Получить товар по артикулу (SKU)
export const getProductBySku = (sku) => products.find(p => p.sku === sku);

// Получить товары по категории
export const getProductsByCategory = (categorySlug) =>
	products.filter(p => p.category === categorySlug);

// Получить популярные товары (первые 4)
export const getPopularProducts = () => products.slice(0, 4);

// Получить минимальную цену среди всех продавцов (в наличии)
export const getMinPrice = (sellers) => {
	const available = sellers.filter(s => s.stock > 0);
	if (available.length === 0) return null;
	return Math.min(...available.map(s => s.price));
};

// Получить максимальную цену среди всех продавцов (в наличии)
export const getMaxPrice = (sellers) => {
	const available = sellers.filter(s => s.stock > 0);
	if (available.length === 0) return null;
	return Math.max(...available.map(s => s.price));
};

// Получить лучшее предложение (самая низкая цена)
export const getBestOffer = (sellers) => {
	const available = sellers.filter(s => s.stock > 0);
	if (available.length === 0) return null;
	return available.reduce((best, current) =>
		current.price < best.price ? current : best
	);
};

// Получить всех продавцов с наличием
export const getAvailableSellers = (sellers) => {
	return sellers.filter(s => s.stock > 0);
};

// Получить всех продавцов
export const getAllSellers = () => {
	const sellerMap = new Map();

	products.forEach(product => {
		product.sellers.forEach(seller => {
			if (!sellerMap.has(seller.id)) {
				sellerMap.set(seller.id, {
					...seller,
					productCount: 0
				});
			}
			// Увеличиваем счётчик товаров
			const existing = sellerMap.get(seller.id);
			existing.productCount = (existing.productCount || 0) + 1;
		});
	});

	return Array.from(sellerMap.values());
};

export default products;