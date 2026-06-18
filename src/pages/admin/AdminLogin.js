import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

function AdminLogin() {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		// Простая проверка (позже заменим на API)
		if (username === 'admin' && password === 'admin123') {
			localStorage.setItem('adminAuth', JSON.stringify({
				loggedIn: true,
				username: 'admin',
				role: 'admin'
			}));
			setLoading(false);
			navigate('/admin');
		} else {
			setError('Неверный логин или пароль');
			setLoading(false);
		}
	};

	return (
		<div className="admin-login-page">
			<div className="admin-login-container">
				<div className="admin-login-logo">
					<span className="login-logo-drill">Drill</span>
					<span className="login-logo-thrill">Thrill</span>
					<span className="login-logo-sub">Админ-панель</span>
				</div>

				<form className="admin-login-form" onSubmit={handleSubmit}>
					{error && (
						<div className="login-error">{error}</div>
					)}

					<div className="form-group">
						<label htmlFor="username">Логин</label>
						<input
							id="username"
							type="text"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							placeholder="Введите логин"
							required
						/>
					</div>

					<div className="form-group">
						<label htmlFor="password">Пароль</label>
						<input
							id="password"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="Введите пароль"
							required
						/>
					</div>

					<button type="submit" className="login-btn" disabled={loading}>
						{loading ? 'Вход...' : 'Войти'}
					</button>

					<div className="login-hint">
						<p>Демо-доступ:</p>
						<p><strong>Логин:</strong> admin</p>
						<p><strong>Пароль:</strong> admin123</p>
					</div>
				</form>
			</div>
		</div>
	);
}

export default AdminLogin;