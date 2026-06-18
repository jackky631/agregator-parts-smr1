import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getBestOffer } from '../data/products';
import useCartStore from '../store/cartStore';
import './styles/ProductPage.css';

function ProductPage() {
	const { id } = useParams();
	const product = getProductById(Number(id));
	const [selectedSeller, setSelectedSeller] = useState(null);
	const addItem = useCartStore(state => state.addItem);
	const isInCart = useCartStore(state => state.isInCart);
	const getItemQuantity = useCartStore(state => state.getItemQuantity);

	if (!product) {
		return (
			<div className="product-page">
				<div className="container">
					<h2>Товар не найден</h2>
					<Link to="/catalog" className="back-link">← Вернуться в каталог</Link>
				</div>
			</div>
		);
	}

	const bestOffer = getBestOffer(product.sellers);
	const availableSellers = product.sellers.filter(s => s.stock > 0);
	const hasMultipleSellers = availableSellers.length > 1;
	const displaySeller = selectedSeller || bestOffer;

	const handleAddToCart = () => {
		if (displaySeller) {
			addItem(product, displaySeller);
		}
	};

	const isItemInCart = displaySeller && isInCart(product.id, displaySeller.id);
	const itemQuantity = displaySeller && getItemQuantity(product.id, displaySeller.id);

	return (
		<div className="product-page">
			<div className="container">
				<div className="breadcrumbs">
					<Link to="/">Главная</Link>
					<span> / </span>
					<Link to="/catalog">Каталог</Link>
					<span> / </span>
					<span className="breadcrumb-current">{product.name}</span>
				</div>

				<div className="product-detail">
					{/* Левая часть - изображение */}
					<div className="product-detail-image">
						<div className="product-detail-image-wrapper">
							<span>{product.image}</span>
						</div>
					</div>

					{/* Правая часть - информация */}
					<div className="product-detail-info">
						<div className="product-detail-manufacturer">{product.manufacturer}</div>
						<h1 className="product-detail-name">{product.name}</h1>

						<div className="product-detail-model">
							Модель: {product.model}
						</div>
						<div className="product-detail-sku">
							Артикул: {product.sku}
						</div>

						<div className="product-detail-prices">
							{bestOffer ? (
								<>
									<span className="product-detail-price">
										от {bestOffer.price.toLocaleString()} ₽
									</span>
									{hasMultipleSellers && (
										<span className="product-detail-offers-count">
											{availableSellers.length} предложения
										</span>
									)}
								</>
							) : (
								<span className="product-detail-price out-of-stock">
									Нет в наличии
								</span>
							)}
						</div>

						{/* Список продавцов */}
						{hasMultipleSellers && (
							<div className="product-sellers">
								<h3>Все продавцы</h3>
								<div className="sellers-list">
									{availableSellers.map((seller) => (
										<div
											key={seller.id}
											className={`seller-item ${selectedSeller?.id === seller.id ? 'active' : ''}`}
											onClick={() => setSelectedSeller(seller)}
										>
											<div className="seller-header">
												<span className="seller-name">
													{seller.name}
													{seller.isVerified && (
														<span className="seller-verified">✓ Проверенный</span>
													)}
												</span>
												<span className="seller-rating">★ {seller.rating}</span>
											</div>
											<div className="seller-details">
												<span className="seller-price">{seller.price.toLocaleString()} ₽</span>
												<span className="seller-city">📍 {seller.city}</span>
												<span className="seller-stock">📦 {seller.stock} шт.</span>
												<span className="seller-delivery">🚚 {seller.deliveryDays} дня</span>
											</div>
										</div>
									))}
								</div>
							</div>
						)}

						{/* Выбранный продавец */}
						{displaySeller && (
							<div className="product-detail-selected-seller">
								<div className="selected-seller-header">
									<span className="selected-seller-price">
										{displaySeller.price.toLocaleString()} ₽
									</span>
									<span className="selected-seller-name">
										{displaySeller.name}
									</span>
								</div>
								<div className="selected-seller-details">
									<span>📍 {displaySeller.city}</span>
									<span>📦 В наличии: {displaySeller.stock} шт.</span>
									<span>🚚 Доставка: {displaySeller.deliveryDays} дня</span>
									{displaySeller.minOrder > 1 && (
										<span>Минимальный заказ: {displaySeller.minOrder} шт.</span>
									)}
								</div>
							</div>
						)}

						<div className="product-detail-actions">
							<button
								className="product-detail-cart-btn"
								onClick={handleAddToCart}
								disabled={!displaySeller}
							>
								{isItemInCart ? `В корзине (${itemQuantity})` : 'Добавить в корзину'}
							</button>
							<button className="product-detail-favorite-btn">
								♡
							</button>
						</div>

						<div className="product-detail-description">
							<h3>Описание</h3>
							<p>{product.description}</p>
						</div>

						<div className="product-detail-specs">
							<h3>Характеристики</h3>
							<div className="specs-list">
								{Object.entries(product.specs).map(([key, value]) => (
									<div key={key} className="spec-item">
										<span className="spec-label">{key}:</span>
										<span className="spec-value">{value}</span>
									</div>
								))}
							</div>
						</div>

						<div className="product-detail-meta">
							<div className="meta-item">
								<span className="meta-label">Производитель:</span>
								<span className="meta-value">{product.manufacturer}</span>
							</div>
							<div className="meta-item">
								<span className="meta-label">Категория:</span>
								<span className="meta-value">{product.category}</span>
							</div>
							<div className="meta-item">
								<span className="meta-label">Артикул:</span>
								<span className="meta-value">{product.sku}</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ProductPage;