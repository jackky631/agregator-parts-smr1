import React from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import './styles/CartPage.css';

function CartPage() {
	const { items, totalItems, totalPrice, removeItem, updateQuantity, clearCart } = useCartStore();

	if (items.length === 0) {
		return (
			<div className="cart-page">
				<div className="cart-empty">
					<span className="empty-icon">🛒</span>
					<h2>Корзина пуста</h2>
					<p>Добавьте товары из <Link to="/catalog" className="empty-link">каталога</Link></p>
				</div>
			</div>
		);
	}

	const handleQuantityChange = (productId, offerId, value) => {
		const numValue = Number(value);
		if (!isNaN(numValue) && numValue >= 0) {
			updateQuantity(productId, offerId, numValue);
		}
	};

	const handleInputBlur = (productId, offerId, value) => {
		const numValue = Number(value);
		if (isNaN(numValue) || numValue < 1) {
			updateQuantity(productId, offerId, 1);
		}
	};

	const handleInputKeyDown = (e, productId, offerId, value) => {
		if (e.key === 'Enter') {
			e.target.blur();
		}
	};

	return (
		<div className="cart-page">
			<div className="cart-header">
				<h2 className="cart-title">Корзина</h2>
				<button className="cart-clear-btn" onClick={clearCart}>
					Очистить корзину
				</button>
			</div>

			<div className="cart-grid">
				<div className="cart-items">
					{items.map((item) => (
						<div key={`${item.productId}-${item.offerId}`} className="cart-item">
							<div className="cart-item-image">
								<span>{item.productImage}</span>
							</div>

							<div className="cart-item-info">
								<Link to={`/product/${item.productId}`} className="cart-item-name">
									{item.productName}
								</Link>
								<div className="cart-item-seller">
									Продавец: {item.sellerName}
								</div>
								<div className="cart-item-sku">
									Артикул: {item.productSku}
								</div>
								<div className="cart-item-price">
									{item.price.toLocaleString()} ₽
								</div>
							</div>

							<div className="cart-item-controls">
								<div className="cart-item-quantity">
									<button
										className="qty-btn"
										onClick={() => updateQuantity(item.productId, item.offerId, item.quantity - 1)}
										aria-label="Уменьшить количество"
									>
										−
									</button>

									<input
										type="text"
										className="qty-input"
										value={item.quantity}
										onChange={(e) => handleQuantityChange(item.productId, item.offerId, e.target.value)}
										onBlur={(e) => handleInputBlur(item.productId, item.offerId, e.target.value)}
										onKeyDown={(e) => handleInputKeyDown(e, item.productId, item.offerId, e.target.value)}
										aria-label="Количество товара"
									/>

									<button
										className="qty-btn"
										onClick={() => updateQuantity(item.productId, item.offerId, item.quantity + 1)}
										aria-label="Увеличить количество"
									>
										+
									</button>
								</div>

								<div className="cart-item-total">
									{(item.price * item.quantity).toLocaleString()} ₽
								</div>

								<button
									className="cart-item-remove"
									onClick={() => removeItem(item.productId, item.offerId)}
									aria-label="Удалить товар"
								>
									✕
								</button>
							</div>
						</div>
					))}
				</div>

				<div className="cart-summary">
					<h3>Итого</h3>
					<div className="summary-row">
						<span>Товаров:</span>
						<span>{totalItems} шт.</span>
					</div>
					<div className="summary-row total">
						<span>Сумма:</span>
						<span>{totalPrice.toLocaleString()} ₽</span>
					</div>
					<button className="checkout-btn">
						Оформить заказ
					</button>
				</div>
			</div>
		</div>
	);
}

export default CartPage;