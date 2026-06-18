// Пользователи системы
const users = [
	{
		id: 1,
		login: 'admin',
		password: 'admin123',
		role: 'admin',
		name: 'Администратор'
	}
];

// Добавляем продавцов как пользователей
const sellers = [
	{ id: 101, login: 'spectech', password: 'spec123', role: 'seller', name: 'ООО "СпецТехСнаб"' },
	{ id: 102, login: 'ivanov', password: 'ivan123', role: 'seller', name: 'ИП Иванов А.А.' },
	{ id: 103, login: 'techtrade', password: 'tech123', role: 'seller', name: 'ООО "ТехноТрейд"' }
];

users.push(...sellers);

export const getAllUsers = () => users;
export const getUserByLogin = (login) => users.find(u => u.login === login);
export const authenticateUser = (login, password) => {
	const user = users.find(u => u.login === login && u.password === password);
	return user || null;
};

export default users;