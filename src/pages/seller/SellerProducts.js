import React from 'react';
import { getOffersBySeller } from '../../data/offers';
import { getModelById } from '../../data/models';
import './SellerLayout.css';

function SellerProducts() {
	const auth = JSON.parse(localStorage.getItem('sellerAuth') || '{}');
	const offers = getOffersBySeller(auth.userId || 0);

	return (
		<div className="seller-products">
			<div className="seller-products-header">
				<h2>Мои товары</h2>
				<button className="add-product-btn">+ Добавить товар</button>
			</div>

			<div className="seller-table-wrapper">
				<table className="seller-table">
					<thead>
						<tr>
							<th>Товар</th>
							<th>Цена</th>
							<th>Остаток</th>
							<th>Статус</th>
							<th>Действия</th>
						</tr>
					</thead>
					<tbody>
						{offers.map((offer) => {
							const model = getModelById(offer.modelId);
							return (
								<tr key={offer.id}>
									<td>{model ? model.name : 'Товар не найден'}</td>
									<td>{offer.price.toLocaleString()} ₽</td>
									<td>{offer.stock} шт.</td>
									<td>
										<span className={`status ${offer.isActive && offer.stock > 0 ? 'active' : 'inactive'}`}>
											{offer.isActive && offer.stock > 0 ? '✅ Активен' : '⏸ Неактивен'}
										</span>
									</td>
									<td>
										<button className="edit-btn">✏️</button>
										<button className="delete-btn">🗑️</button>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			{offers.length === 0 && (
				<div className="seller-empty">
					<p>У вас пока нет товаров. Добавьте первый!</p>
				</div>
			)}
		</div>
	);
}

export default SellerProducts;