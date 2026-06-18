// Предложения продавцов (создаёт продавец в ЛК)
const offers = [
	{
		id: 1001,
		modelId: 1, // Двигатель Caterpillar C9
		sellerId: 101, // ООО "СпецТехСнаб"
		price: 450000,
		oldPrice: 520000,
		stock: 5,
		deliveryDays: 3,
		minOrder: 1,
		isActive: true,
		createdAt: '2026-01-15',
		updatedAt: '2026-01-15'
	},
	{
		id: 1002,
		modelId: 1,
		sellerId: 102, // ИП Иванов
		price: 430000,
		oldPrice: null,
		stock: 3,
		deliveryDays: 5,
		minOrder: 1,
		isActive: true,
		createdAt: '2026-01-16',
		updatedAt: '2026-01-16'
	},
	{
		id: 1003,
		modelId: 1,
		sellerId: 103, // ООО "ТехноТрейд"
		price: 470000,
		oldPrice: null,
		stock: 0,
		deliveryDays: 7,
		minOrder: 2,
		isActive: false,
		createdAt: '2026-01-17',
		updatedAt: '2026-01-17'
	},
	{
		id: 1004,
		modelId: 2, // Трансмиссия Allison 3000
		sellerId: 101,
		price: 320000,
		oldPrice: null,
		stock: 4,
		deliveryDays: 4,
		minOrder: 1,
		isActive: true,
		createdAt: '2026-01-15',
		updatedAt: '2026-01-15'
	},
	{
		id: 1005,
		modelId: 3, // Гидронасос Rexroth
		sellerId: 101,
		price: 180000,
		oldPrice: 210000,
		stock: 8,
		deliveryDays: 3,
		minOrder: 1,
		isActive: true,
		createdAt: '2026-01-15',
		updatedAt: '2026-01-15'
	}
];

// Вспомогательные функции
export const getAllOffers = () => offers;
export const getOfferById = (id) => offers.find(o => o.id === id);
export const getOffersByModel = (modelId) => offers.filter(o => o.modelId === modelId && o.isActive);
export const getOffersBySeller = (sellerId) => offers.filter(o => o.sellerId === sellerId);
export const getActiveOffersByModel = (modelId) => {
	return offers.filter(o => o.modelId === modelId && o.isActive && o.stock > 0);
};

// Получить лучшее предложение для модели
export const getBestOfferForModel = (modelId) => {
	const active = getActiveOffersByModel(modelId);
	if (active.length === 0) return null;
	return active.reduce((best, current) => current.price < best.price ? current : best);
};

// Получить минимальную цену для модели
export const getMinPriceForModel = (modelId) => {
	const active = getActiveOffersByModel(modelId);
	if (active.length === 0) return null;
	return Math.min(...active.map(o => o.price));
};

export default offers;