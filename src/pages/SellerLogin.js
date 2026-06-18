import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authenticateUser } from '../data/users';
import './styles/SellerLogin.css';

function SellerLogin() {
	const [login, setLogin] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		const user = authenticateUser(login, password);

		if (user && user.role === 'seller') {
			localStorage.setItem('sellerAuth', JSON.stringify({
				loggedIn: true,
				userId: user.id,
				name: user.name,
				role: user.role
			}));
			// Исправлено: /seller вместо /seller/dashboard
			navigate('/seller');
		} else if (user && user.role === 'admin') {
			localStorage.setItem('adminAuth', JSON.stringify({
				loggedIn: true,
				username: user.name,
				role: 'admin'
			}));
			navigate('/admin');
		} else {
			setError('Неверный логин или пароль');
		}
	};

	return (
		<div className="seller-login-page">
			<div className="seller-login-container">
				<h2>Вход в личный кабинет</h2>
				<p className="subtitle">Продавца</p>
				<form onSubmit={handleSubmit}>
					{error && <div className="login-error">{error}</div>}
					<div className="form-group">
						<label>Логин</label>
						<input
							type="text"
							value={login}
							onChange={(e) => setLogin(e.target.value)}
							placeholder="Введите логин"
							required
						/>
					</div>
					<div className="form-group">
						<label>Пароль</label>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="Введите пароль"
							required
						/>
					</div>
					<button type="submit" className="login-btn">Войти</button>
				</form>
				<div className="login-footer">
					<p>Тестовые данные:</p>
					<p style={{ fontSize: '12px', color: 'rgba(247,251,253,0.2)' }}>
						Логин: spectech / Пароль: spec123
					</p>
				</div>
			</div>
		</div>
	);
}

export default SellerLogin;