import React, { useState } from 'react';
import { getAllSellers } from '../../data/products';
import './AdminSellers.css';

function AdminSellers() {
	const [sellers] = useState(getAllSellers());
	const [searchTerm, setSearchTerm] = useState('');
	const [editingId, setEditingId] = useState(null);
	const [formData, setFormData] = useState({
		name: '',
		city: '',
		isVerified: false,
		rating: 4.5
	});

	const filteredSellers = sellers.filter(seller =>
		seller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
		seller.city.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const handleEdit = (seller) => {
		setEditingId(seller.id);
		setFormData({
			name: seller.name,
			city: seller.city,
			isVerified: seller.isVerified || false,
			rating: seller.rating || 4.5
		});
	};

	const handleSave = (id) => {
		console.log('Сохраняем продавца:', id, formData);
		setEditingId(null);
		alert('Продавец обновлён!');
	};

	const handleDelete = (id) => {
		if (window.confirm('Удалить этого продавца?')) {
			console.log('Удаляем продавца:', id);
			alert('Продавец удалён!');
		}
	};

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value
		}));
	};

	const handleAddNew = () => {
		console.log('Добавляем нового продавца:', formData);
		alert('Продавец создан!');
		setFormData({ name: '', city: '', isVerified: false, rating: 4.5 });
	};

	return (
		<div className="admin-sellers">
			<div className="admin-sellers-header">
				<h2 className="admin-page-title">Продавцы</h2>
				<button
					className="admin-add-btn"
					onClick={() => setFormData({ name: '', city: '', isVerified: false, rating: 4.5 })}
				>
					+ Добавить продавца
				</button>
			</div>

			<div className="admin-search-bar">
				<input
					type="text"
					placeholder="Поиск по названию или городу..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					className="admin-search-input"
				/>
				<span className="admin-search-count">
					Найдено: {filteredSellers.length} продавцов
				</span>
			</div>

			{/* Форма добавления нового продавца */}
			<div className="admin-seller-form">
				<div className="admin-seller-form-grid">
					<div className="admin-form-group">
						<label>Название *</label>
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							placeholder="Например: ООО 'СпецТехСнаб'"
						/>
					</div>
					<div className="admin-form-group">
						<label>Город *</label>
						<input
							type="text"
							name="city"
							value={formData.city}
							onChange={handleChange}
							placeholder="Например: Москва"
						/>
					</div>
					<div className="admin-form-group">
						<label>Рейтинг</label>
						<input
							type="number"
							step="0.1"
							name="rating"
							value={formData.rating}
							onChange={handleChange}
							placeholder="4.8"
						/>
					</div>
					<div className="admin-form-group admin-form-checkbox">
						<label>
							<input
								type="checkbox"
								name="isVerified"
								checked={formData.isVerified}
								onChange={handleChange}
							/>
							Проверенный продавец
						</label>
					</div>
					<div className="admin-form-actions-inline">
						<button
							className="admin-form-submit-small"
							onClick={handleAddNew}
						>
							Добавить продавца
						</button>
					</div>
				</div>
			</div>

			{/* Таблица продавцов */}
			<div className="admin-table-wrapper">
				<table className="admin-table">
					<thead>
						<tr>
							<th>ID</th>
							<th>Название</th>
							<th>Город</th>
							<th>Рейтинг</th>
							<th>Статус</th>
							<th>Товаров</th>
							<th>Действия</th>
						</tr>
					</thead>
					<tbody>
						{filteredSellers.map((seller) => {
							const isEditing = editingId === seller.id;

							return (
								<tr key={seller.id}>
									<td className="admin-cell-id">#{seller.id}</td>
									<td>
										{isEditing ? (
											<input
												type="text"
												value={formData.name}
												name="name"
												onChange={handleChange}
												className="admin-inline-input"
											/>
										) : (
											seller.name
										)}
									</td>
									<td>
										{isEditing ? (
											<input
												type="text"
												value={formData.city}
												name="city"
												onChange={handleChange}
												className="admin-inline-input"
											/>
										) : (
											seller.city
										)}
									</td>
									<td>
										{isEditing ? (
											<input
												type="number"
												step="0.1"
												value={formData.rating}
												name="rating"
												onChange={handleChange}
												className="admin-inline-input"
												style={{ width: '60px' }}
											/>
										) : (
											`⭐ ${seller.rating || '—'}`
										)}
									</td>
									<td>
										{isEditing ? (
											<input
												type="checkbox"
												checked={formData.isVerified}
												name="isVerified"
												onChange={handleChange}
											/>
										) : (
											<span className={`admin-status ${seller.isVerified ? 'verified' : 'unverified'}`}>
												{seller.isVerified ? '✅ Проверен' : '⏳ Не проверен'}
											</span>
										)}
									</td>
									<td>{seller.productCount || 0}</td>
									<td className="admin-cell-actions">
										{isEditing ? (
											<>
												<button
													className="admin-action-btn save"
													onClick={() => handleSave(seller.id)}
													title="Сохранить"
												>
													💾
												</button>
												<button
													className="admin-action-btn cancel"
													onClick={() => setEditingId(null)}
													title="Отмена"
												>
													✕
												</button>
											</>
										) : (
											<>
												<button
													className="admin-action-btn edit"
													onClick={() => handleEdit(seller)}
													title="Редактировать"
												>
													✏️
												</button>
												<button
													className="admin-action-btn delete"
													onClick={() => handleDelete(seller.id)}
													title="Удалить"
												>
													🗑️
												</button>
											</>
										)}
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			{filteredSellers.length === 0 && (
				<div className="admin-empty-state">
					<span className="empty-icon">🏪</span>
					<p>Продавцы не найдены</p>
				</div>
			)}
		</div>
	);
}

export default AdminSellers;