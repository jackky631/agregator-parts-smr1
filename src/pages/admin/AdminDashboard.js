import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAdminAuthenticated, adminLogout, getAdminUser } from '../../utils/adminAuth';
import './AdminDashboard.css';

function AdminDashboard() {
	const navigate = useNavigate();

	useEffect(() => {
		if (!isAdminAuthenticated()) {
			navigate('/admin-login');
		}
	}, [navigate]);

	const user = getAdminUser();
	const handleLogout = () => {
		adminLogout();
		navigate('/admin-login');
	};

	return (
		<div className="admin-dashboard">
			<div className="admin-header">
				<div>
					<h1 className="admin-title">Панель управления</h1>
					<p className="admin-user">👤 {user?.username || 'Admin'}</p>
				</div>
				<button className="admin-logout-btn" onClick={handleLogout}>
					Выйти
				</button>
			</div>

			<div className="admin-stats">
				<div className="stat-card">
					<div className="stat-number">12</div>
					<div className="stat-label">Товаров</div>
				</div>
				<div className="stat-card">
					<div className="stat-number">8</div>
					<div className="stat-label">Категорий</div>
				</div>
				<div className="stat-card">
					<div className="stat-number">15</div>
					<div className="stat-label">Продавцов</div>
				</div>
				<div className="stat-card">
					<div className="stat-number">24</div>
					<div className="stat-label">Заказов</div>
				</div>
			</div>

			<div className="admin-welcome">
				<h2>Добро пожаловать в админ-панель!</h2>
				<p>Здесь вы можете управлять товарами, категориями и продавцами.</p>
				<p className="admin-hint">Скоро здесь появится полный функционал управления.</p>
			</div>
		</div>
	);
}

export default AdminDashboard;