// Проверка авторизации
export const isAdminAuthenticated = () => {
	const auth = localStorage.getItem('adminAuth');
	if (!auth) return false;

	try {
		const data = JSON.parse(auth);
		return data.loggedIn === true;
	} catch {
		return false;
	}
};

// Выход из админки
export const adminLogout = () => {
	localStorage.removeItem('adminAuth');
};

// Получение данных пользователя
export const getAdminUser = () => {
	const auth = localStorage.getItem('adminAuth');
	if (!auth) return null;

	try {
		return JSON.parse(auth);
	} catch {
		return null;
	}
};