// Продавцы (регистрируются через админа)
const sellers = [
	{
		id: 101,
		name: 'ООО "СпецТехСнаб"',
		city: 'Москва',
		rating: 4.8,
		isVerified: true,
		// Данные для входа
		login: 'spectech',
		password: 'spec123', // В реальности хешируется
		email: 'info@spectech.ru',
		phone: '+7 (495) 123-45-67',
		createdAt: '2026-01-10',
		status: 'active' // active, pending, blocked
	},
	{
		id: 102,
		name: 'ИП Иванов А.А.',
		city: 'Санкт-Петербург',
		rating: 4.2,
		isVerified: false,
		login: 'ivanov',
		password: 'ivan123',
		email: 'ivanov@mail.ru',
		phone: '+7 (812) 234-56-78',
		createdAt: '2026-01-12',
		status: 'pending' // ожидает подтверждения
	},
	{
		id: 103,
		name: 'ООО "ТехноТрейд"',
		city: 'Новосибирск',
		rating: 4.5,
		isVerified: true,
		login: 'techtrade',
		password: 'tech123',
		email: 'info@techtrade.ru',
		phone: '+7 (383) 345-67-89',
		createdAt: '2026-01-14',
		status: 'active'
	}
];

// Вспомогательные функции
export const getAllSellers = () => sellers;
export const getSellerById = (id) => sellers.find(s => s.id === id);
export const getSellerByLogin = (login) => sellers.find(s => s.login === login);
export const getActiveSellers = () => sellers.filter(s => s.status === 'active');

// Аутентификация продавца
export const authenticateSeller = (login, password) => {
	const seller = sellers.find(s => s.login === login && s.password === password);
	if (seller && seller.status === 'active') {
		return seller;
	}
	return null;
};

export default sellers;