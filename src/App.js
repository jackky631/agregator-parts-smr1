import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
// Админ
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminCategories from './pages/admin/AdminCategories';
import AdminSellers from './pages/admin/AdminSellers';
// Продавец
import SellerLogin from './pages/SellerLogin';
import SellerLayout from './pages/seller/SellerLayout';
import SellerDashboard from './pages/seller/SellerDashboard';
import SellerProducts from './pages/seller/SellerProducts';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				{/* Пользовательские маршруты */}
				<Route path="/" element={<Layout />}>
					<Route index element={<HomePage />} />
					<Route path="catalog" element={<CatalogPage />} />
					<Route path="product/:id" element={<ProductPage />} />
					<Route path="cart" element={<CartPage />} />
				</Route>

				{/* Админ-маршруты */}
				<Route path="/admin-login" element={<AdminLogin />} />
				<Route path="/admin" element={<AdminLayout />}>
					<Route index element={<AdminDashboard />} />
					<Route path="products" element={<AdminProducts />} />
					<Route path="products/new" element={<AdminProductForm />} />
					<Route path="products/edit/:id" element={<AdminProductForm />} />
					<Route path="categories" element={<AdminCategories />} />
					<Route path="sellers" element={<AdminSellers />} />
					<Route path="orders" element={<div>Заказы</div>} />
				</Route>

				{/* Продавец-маршруты */}
				<Route path="/seller-login" element={<SellerLogin />} />
				<Route path="/seller" element={<SellerLayout />}>
					<Route index element={<SellerDashboard />} />
					<Route path="products" element={<SellerProducts />} />
					<Route path="orders" element={<div>Заказы продавца</div>} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;