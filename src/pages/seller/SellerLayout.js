import React, { useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import './SellerLayout.css';

function SellerLayout() {
	const navigate = useNavigate();

	useEffect(() => {
		const auth = localStorage.getItem('sellerAuth');
		if (!auth) {
			navigate('/seller-login');
		}
	}, [navigate]);

	const handleLogout = () => {
		localStorage.removeItem('sellerAuth');
		navigate('/seller-login');
	};

	const auth = JSON.parse(localStorage.getItem('sellerAuth') || '{}');

	return (
		<div className="seller-layout">
			<aside className="seller-sidebar">
				<div className="seller-logo">📦 DrillThrill</div>
				<div className="seller-user">
					<span className="seller-avatar">👤</span>
					<span className="seller-name">{auth.name || 'Продавец'}</span>
				</div>
				<nav className="seller-nav">
					<Link to="/seller" className="seller-link">📊 Дашборд</Link>
					<Link to="/seller/products" className="seller-link">📦 Мои товары</Link>
					<Link to="/seller/orders" className="seller-link">📋 Заказы</Link>
				</nav>
				<button className="seller-logout" onClick={handleLogout}>🚪 Выйти</button>
			</aside>
			<main className="seller-content">
				<Outlet />
			</main>
		</div>
	);
}

export default SellerLayout;