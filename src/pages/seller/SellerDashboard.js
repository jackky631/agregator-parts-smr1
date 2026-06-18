import React from 'react';
import { getOffersBySeller } from '../../data/offers';
import './SellerLayout.css';

function SellerDashboard() {
	const auth = JSON.parse(localStorage.getItem('sellerAuth') || '{}');
	const offers = getOffersBySeller(auth.userId || 0);

	const stats = {
		total: offers.length,
		active: offers.filter(o => o.isActive).length,
		outOfStock: offers.filter(o => o.stock === 0).length,
		totalValue: offers.reduce((sum, o) => sum + (o.price * o.stock), 0)
	};

	return (
		<div className="seller-dashboard">
			<h2>Добро пожаловать, {auth.name}!</h2>

			<div className="seller-stats">
				<div className="stat-card">
					<div className="stat-number">{stats.total}</div>
					<div className="stat-label">Всего товаров</div>
				</div>
				<div className="stat-card">
					<div className="stat-number">{stats.active}</div>
					<div className="stat-label">Активных</div>
				</div>
				<div className="stat-card">
					<div className="stat-number">{stats.outOfStock}</div>
					<div className="stat-label">Нет в наличии</div>
				</div>
				<div className="stat-card">
					<div className="stat-number">{stats.totalValue.toLocaleString()} ₽</div>
					<div className="stat-label">Общая стоимость</div>
				</div>
			</div>
		</div>
	);
}

export default SellerDashboard;