// Модели товаров (создаёт админ, без продавцов)
const models = [
	{
		id: 1,
		sku: 'DT-ENG-001',
		name: 'Двигатель Caterpillar C9',
		description: 'Мощный двигатель для буровых установок. Объём 8.8 л, мощность 350 л.с.',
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
		createdAt: '2026-01-15',
		updatedAt: '2026-01-15'
	},
	{
		id: 2,
		sku: 'DT-TRN-002',
		name: 'Трансмиссия Allison 3000',
		description: 'Гидромеханическая трансмиссия для спецтехники.',
		image: '⚙️',
		category: 'transmission',
		manufacturer: 'Allison',
		model: '3000',
		specs: {
			type: 'гидромеханическая',
			gears: '6',
			torque: '1200 Нм'
		},
		createdAt: '2026-01-15',
		updatedAt: '2026-01-15'
	},
	{
		id: 3,
		sku: 'DT-HYD-003',
		name: 'Гидронасос Rexroth A4VG',
		description: 'Высокопроизводительный гидронасос для систем ГНБ.',
		image: '💧',
		category: 'hydraulics',
		manufacturer: 'Rexroth',
		model: 'A4VG',
		specs: {
			type: 'аксиально-поршневой',
			pressure: '400 бар',
			flow: '180 л/мин'
		},
		createdAt: '2026-01-15',
		updatedAt: '2026-01-15'
	}
];

// Вспомогательные функции
export const getAllModels = () => models;
export const getModelById = (id) => models.find(m => m.id === id);
export const getModelsByCategory = (category) => models.filter(m => m.category === category);

export default models;