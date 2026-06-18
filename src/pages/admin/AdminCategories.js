import React, { useState } from 'react';
import { getAllCategories } from '../../data/categories';
import './AdminCategories.css';

function AdminCategories() {
	const [categories] = useState(getAllCategories());
	const [searchTerm, setSearchTerm] = useState('');
	const [editingId, setEditingId] = useState(null);
	const [formData, setFormData] = useState({
		name: '',
		icon: '',
		slug: '',
		popular: false
	});

	const filteredCategories = categories.filter(cat =>
		cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
		cat.slug.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const handleEdit = (category) => {
		setEditingId(category.id);
		setFormData({
			name: category.name,
			icon: category.icon,
			slug: category.slug,
			popular: category.popular || false
		});
	};

	const handleSave = (id) => {
		console.log('Сохраняем категорию:', id, formData);
		setEditingId(null);
		alert('Категория обновлена!');
	};

	const handleDelete = (id) => {
		if (window.confirm('Удалить эту категорию?')) {
			console.log('Удаляем категорию:', id);
			alert('Категория удалена!');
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
		console.log('Добавляем новую категорию:', formData);
		alert('Категория создана!');
		setFormData({ name: '', icon: '', slug: '', popular: false });
	};

	return (
		<div className="admin-categories">
			<div className="admin-categories-header">
				<h2 className="admin-page-title">Категории</h2>
				<button
					className="admin-add-btn"
					onClick={() => setFormData({ name: '', icon: '', slug: '', popular: false })}
				>
					+ Добавить категорию
				</button>
			</div>

			<div className="admin-search-bar">
				<input
					type="text"
					placeholder="Поиск по названию или slug..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					className="admin-search-input"
				/>
				<span className="admin-search-count">
					Найдено: {filteredCategories.length} категорий
				</span>
			</div>

			{/* Форма добавления новой категории */}
			<div className="admin-category-form">
				<div className="admin-category-form-grid">
					<div className="admin-form-group">
						<label>Название *</label>
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							placeholder="Например: Двигатель"
						/>
					</div>
					<div className="admin-form-group">
						<label>Иконка (эмодзи)</label>
						<input
							type="text"
							name="icon"
							value={formData.icon}
							onChange={handleChange}
							placeholder="🔧"
							maxLength="2"
						/>
					</div>
					<div className="admin-form-group">
						<label>Slug (URL) *</label>
						<input
							type="text"
							name="slug"
							value={formData.slug}
							onChange={handleChange}
							placeholder="Например: engine"
						/>
					</div>
					<div className="admin-form-group admin-form-checkbox">
						<label>
							<input
								type="checkbox"
								name="popular"
								checked={formData.popular}
								onChange={handleChange}
							/>
							Показывать на главной (популярная)
						</label>
					</div>
					<div className="admin-form-actions-inline">
						<button
							className="admin-form-submit-small"
							onClick={handleAddNew}
						>
							Добавить категорию
						</button>
					</div>
				</div>
			</div>

			{/* Таблица категорий */}
			<div className="admin-table-wrapper">
				<table className="admin-table">
					<thead>
						<tr>
							<th>ID</th>
							<th>Иконка</th>
							<th>Название</th>
							<th>Slug</th>
							<th>На главной</th>
							<th>Товаров</th>
							<th>Действия</th>
						</tr>
					</thead>
					<tbody>
						{filteredCategories.map((category) => {
							const isEditing = editingId === category.id;

							return (
								<tr key={category.id}>
									<td className="admin-cell-id">#{category.id}</td>
									<td className="admin-cell-icon">{category.icon}</td>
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
											category.name
										)}
									</td>
									<td>
										{isEditing ? (
											<input
												type="text"
												value={formData.slug}
												name="slug"
												onChange={handleChange}
												className="admin-inline-input"
											/>
										) : (
											category.slug
										)}
									</td>
									<td>
										{isEditing ? (
											<input
												type="checkbox"
												checked={formData.popular}
												name="popular"
												onChange={handleChange}
											/>
										) : (
											category.popular ? '✅ Да' : '—'
										)}
									</td>
									<td>0</td>
									<td className="admin-cell-actions">
										{isEditing ? (
											<>
												<button
													className="admin-action-btn save"
													onClick={() => handleSave(category.id)}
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
													onClick={() => handleEdit(category)}
													title="Редактировать"
												>
													✏️
												</button>
												<button
													className="admin-action-btn delete"
													onClick={() => handleDelete(category.id)}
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

			{filteredCategories.length === 0 && (
				<div className="admin-empty-state">
					<span className="empty-icon">🏷️</span>
					<p>Категории не найдены</p>
				</div>
			)}
		</div>
	);
}

export default AdminCategories;