import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllProducts, getBestOffer } from '../../data/products';
import './AdminProducts.css';

function AdminProducts() {
	const navigate = useNavigate();
	const [products] = useState(getAllProducts());
	const [searchTerm, setSearchTerm] = useState('');

	const filteredProducts = products.filter(product =>
		product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
		product.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const handleDelete = (id) => {
		if (window.confirm('Удалить этот товар?')) {
			console.log('Удаляем товар:', id);
			// TODO: Реализовать удаление
		}
	};

	const handleEdit = (id) => {
		navigate(`/admin/products/edit/${id}`);
	};

	return (
		<div className="admin-products">
			<div className="admin-products-header">
				<h2 className="admin-page-title">Товары</h2>
				<button
					className="admin-add-btn"
					onClick={() => navigate('/admin/products/new')}
				>
					+ Добавить товар
				</button>
			</div>

			<div className="admin-search-bar">
				<input
					type="text"
					placeholder="Поиск по названию или производителю..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					className="admin-search-input"
				/>
				<span className="admin-search-count">
					Найдено: {filteredProducts.length} товаров
				</span>
			</div>

			<div className="admin-table-wrapper">
				<table className="admin-table">
					<thead>
						<tr>
							<th>ID</th>
							<th>Артикул</th>
							<th>Товар</th>
							<th>Производитель</th>
							<th>Цена</th>
							<th>Продавцов</th>
							<th>Статус</th>
							<th>Действия</th>
						</tr>
					</thead>
					<tbody>
						{filteredProducts.map((product) => {
							const bestOffer = getBestOffer(product.sellers);
							const hasStock = product.sellers ? product.sellers.some(s => s.stock > 0) : false;
							const sellersCount = product.sellers ? product.sellers.length : 0;

							return (
								<tr key={product.id}>
									<td className="admin-cell-id">#{product.id}</td>
									<td className="admin-cell-sku">{product.sku || '—'}</td>
									<td className="admin-cell-product">
										<div className="admin-product-info">
											<span className="admin-product-icon">{product.image}</span>
											<span className="admin-product-name">{product.name}</span>
										</div>
									</td>
									<td>{product.manufacturer}</td>
									<td className="admin-cell-price">
										{bestOffer ? `${bestOffer.price.toLocaleString()} ₽` : '—'}
									</td>
									<td>{sellersCount}</td>
									<td>
										<span className={`admin-status ${hasStock ? 'in-stock' : 'out-of-stock'}`}>
											{hasStock ? 'В наличии' : 'Нет в наличии'}
										</span>
									</td>
									<td className="admin-cell-actions">
										<button
											className="admin-action-btn edit"
											onClick={() => handleEdit(product.id)}
											title="Редактировать"
										>
											✏️
										</button>
										<button
											className="admin-action-btn delete"
											onClick={() => handleDelete(product.id)}
											title="Удалить"
										>
											🗑️
										</button>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			{filteredProducts.length === 0 && (
				<div className="admin-empty-state">
					<span className="empty-icon">📦</span>
					<p>Товары не найдены</p>
				</div>
			)}
		</div>
	);
}

export default AdminProducts;