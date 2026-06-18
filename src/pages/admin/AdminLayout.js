import React, { useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { isAdminAuthenticated, adminLogout } from '../../utils/adminAuth';
import './AdminLayout.css';

function AdminLayout() {
	const navigate = useNavigate();

	useEffect(() => {
		if (!isAdminAuthenticated()) {
			navigate('/admin-login');
		}
	}, [navigate]);

	const handleLogout = () => {
		adminLogout();
		navigate('/admin-login');
	};

	return (
		<div className="admin-layout">
			<aside className="admin-sidebar">
				<div className="admin-sidebar-logo">
					<span className="sidebar-logo-drill">Drill</span>
					<span className="sidebar-logo-thrill">Thrill</span>
					<span className="sidebar-logo-sub">Админ</span>
				</div>

				<nav className="admin-sidebar-nav">
					<Link to="/admin" className="sidebar-link">
						<span className="sidebar-icon">📊</span>
						Дашборд
					</Link>
					<Link to="/admin/products" className="sidebar-link">
						<span className="sidebar-icon">📦</span>
						Товары
					</Link>
					<Link to="/admin/categories" className="sidebar-link">
						<span className="sidebar-icon">🏷️</span>
						Категории
					</Link>
					<Link to="/admin/sellers" className="sidebar-link">
						<span className="sidebar-icon">🏪</span>
						Продавцы
					</Link>
					<Link to="/admin/orders" className="sidebar-link">
						<span className="sidebar-icon">📋</span>
						Заказы
					</Link>
				</nav>

				<button className="sidebar-logout" onClick={handleLogout}>
					🚪 Выйти
				</button>
			</aside>

			<main className="admin-content">
				<Outlet />
			</main>
		</div>
	);
}

export default AdminLayout;