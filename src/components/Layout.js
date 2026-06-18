import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import './Layout.css';

function Layout() {
	const totalItems = useCartStore(state => state.totalItems);

	return (
		<div className="layout">
			<header className="header">
				<div className="container header-inner">
					<Link to="/" className="logo">
						<span className="logo-drill">Drill</span>
						<span className="logo-thrill">Thrill</span>
					</Link>

					<nav className="nav">
						<Link to="/" className="nav-link">Главная</Link>
						<Link to="/catalog" className="nav-link">Каталог</Link>
						<Link to="/cart" className="nav-link cart-link">
							🛒 Корзина
							{totalItems > 0 && (
								<span className="cart-badge">{totalItems}</span>
							)}
						</Link>
					</nav>
				</div>
			</header>

			<main className="main">
				<div className="container">
					<Outlet />
				</div>
			</main>

			<footer className="footer">
				<div className="container">
					<p>© 2026 <span className="highlight">Drill</span>Thrill — агрегатор запчастей для спецтехники</p>
					<p className="footer-sub">Все права защищены</p>
				</div>
			</footer>
		</div>
	);
}

export default Layout;