import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../../data/products';
import './AdminProductForm.css';

function AdminProductForm() {
	const { id } = useParams();
	const navigate = useNavigate();
	const isEdit = !!id;

	const [formData, setFormData] = useState({
		sku: '',
		name: '',
		description: '',
		image: '🔧',
		category: '',
		manufacturer: '',
		model: '',
		specs: [{ key: '', value: '' }],
		sellers: [
			{
				name: '',
				city: '',
				price: '',
				oldPrice: '',
				stock: '',
				rating: '',
				isVerified: false,
				deliveryDays: '',
				minOrder: '',
				reviews: ''
			}
		]
	});

	// Загрузка данных при редактировании
	useEffect(() => {
		if (isEdit) {
			const product = getProductById(Number(id));
			if (product) {
				setFormData({
					sku: product.sku || '',
					name: product.name,
					description: product.description || '',
					image: product.image || '🔧',
					category: product.category || '',
					manufacturer: product.manufacturer || '',
					model: product.model || '',
					specs: product.specs ? Object.entries(product.specs).map(([key, value]) => ({ key, value })) : [{ key: '', value: '' }],
					sellers: product.sellers || [{ name: '', city: '', price: '', oldPrice: '', stock: '', rating: '', isVerified: false, deliveryDays: '', minOrder: '', reviews: '' }]
				});
			}
		}
	}, [id, isEdit]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	};

	const handleSpecChange = (index, field, value) => {
		const newSpecs = [...formData.specs];
		newSpecs[index][field] = value;
		setFormData(prev => ({ ...prev, specs: newSpecs }));
	};

	const addSpec = () => {
		setFormData(prev => ({
			...prev,
			specs: [...prev.specs, { key: '', value: '' }]
		}));
	};

	const removeSpec = (index) => {
		if (formData.specs.length <= 1) return;
		setFormData(prev => ({
			...prev,
			specs: prev.specs.filter((_, i) => i !== index)
		}));
	};

	const handleSellerChange = (index, field, value) => {
		const newSellers = [...formData.sellers];
		newSellers[index][field] = value;
		setFormData(prev => ({ ...prev, sellers: newSellers }));
	};

	const addSeller = () => {
		setFormData(prev => ({
			...prev,
			sellers: [
				...prev.sellers,
				{ name: '', city: '', price: '', oldPrice: '', stock: '', rating: '', isVerified: false, deliveryDays: '', minOrder: '', reviews: '' }
			]
		}));
	};

	const removeSeller = (index) => {
		if (formData.sellers.length <= 1) return;
		setFormData(prev => ({
			...prev,
			sellers: prev.sellers.filter((_, i) => i !== index)
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Сохранение товара:', formData);
		alert(isEdit ? 'Товар обновлён!' : 'Товар создан!');
		navigate('/admin/products');
	};

	return (
		<div className="admin-product-form">
			<div className="admin-form-header">
				<h2 className="admin-form-title">{isEdit ? 'Редактирование товара' : 'Добавление товара'}</h2>
				<button className="admin-form-back" onClick={() => navigate('/admin/products')}>
					← Назад
				</button>
			</div>

			<form className="admin-form" onSubmit={handleSubmit}>
				{/* Основная информация */}
				<div className="admin-form-section">
					<h3 className="admin-form-section-title">Основная информация</h3>

					<div className="admin-form-grid">
						<div className="admin-form-group">
							<label>Артикул (SKU) *</label>
							<input
								type="text"
								name="sku"
								value={formData.sku}
								onChange={handleChange}
								placeholder="Например: DT-ENG-001"
								required
							/>
						</div>

						<div className="admin-form-group">
							<label>Название *</label>
							<input
								type="text"
								name="name"
								value={formData.name}
								onChange={handleChange}
								placeholder="Введите название товара"
								required
							/>
						</div>

						<div className="admin-form-group">
							<label>Производитель *</label>
							<input
								type="text"
								name="manufacturer"
								value={formData.manufacturer}
								onChange={handleChange}
								placeholder="Например: Caterpillar"
								required
							/>
						</div>

						<div className="admin-form-group">
							<label>Модель</label>
							<input
								type="text"
								name="model"
								value={formData.model}
								onChange={handleChange}
								placeholder="Например: C9"
							/>
						</div>

						<div className="admin-form-group">
							<label>Категория *</label>
							<input
								type="text"
								name="category"
								value={formData.category}
								onChange={handleChange}
								placeholder="Например: engine"
								required
							/>
						</div>

						<div className="admin-form-group">
							<label>Иконка (эмодзи)</label>
							<input
								type="text"
								name="image"
								value={formData.image}
								onChange={handleChange}
								placeholder="🔧"
								maxLength="2"
							/>
						</div>
					</div>

					<div className="admin-form-group">
						<label>Описание</label>
						<textarea
							name="description"
							value={formData.description}
							onChange={handleChange}
							rows="4"
							placeholder="Подробное описание товара..."
						/>
					</div>
				</div>

				{/* Характеристики */}
				<div className="admin-form-section">
					<div className="admin-form-section-header">
						<h3 className="admin-form-section-title">Характеристики</h3>
						<button type="button" className="admin-add-btn-small" onClick={addSpec}>
							+ Добавить характеристику
						</button>
					</div>

					{formData.specs.map((spec, index) => (
						<div key={index} className="admin-form-spec-row">
							<div className="admin-form-group">
								<label>Название</label>
								<input
									type="text"
									value={spec.key}
									onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
									placeholder="Например: Мощность"
								/>
							</div>
							<div className="admin-form-group">
								<label>Значение</label>
								<input
									type="text"
									value={spec.value}
									onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
									placeholder="Например: 350 л.с."
								/>
							</div>
							<button
								type="button"
								className="admin-remove-btn"
								onClick={() => removeSpec(index)}
								disabled={formData.specs.length <= 1}
							>
								✕
							</button>
						</div>
					))}
				</div>

				{/* Продавцы */}
				<div className="admin-form-section">
					<div className="admin-form-section-header">
						<h3 className="admin-form-section-title">Продавцы</h3>
						<button type="button" className="admin-add-btn-small" onClick={addSeller}>
							+ Добавить продавца
						</button>
					</div>

					{formData.sellers.map((seller, index) => (
						<div key={index} className="admin-form-seller-block">
							<div className="admin-form-seller-header">
								<span className="admin-form-seller-number">Продавец #{index + 1}</span>
								<button
									type="button"
									className="admin-remove-btn"
									onClick={() => removeSeller(index)}
									disabled={formData.sellers.length <= 1}
								>
									✕ Удалить
								</button>
							</div>

							<div className="admin-form-grid">
								<div className="admin-form-group">
									<label>Название *</label>
									<input
										type="text"
										value={seller.name}
										onChange={(e) => handleSellerChange(index, 'name', e.target.value)}
										placeholder="ООО 'СпецТехСнаб'"
										required
									/>
								</div>

								<div className="admin-form-group">
									<label>Город *</label>
									<input
										type="text"
										value={seller.city}
										onChange={(e) => handleSellerChange(index, 'city', e.target.value)}
										placeholder="Москва"
										required
									/>
								</div>

								<div className="admin-form-group">
									<label>Цена *</label>
									<input
										type="number"
										value={seller.price}
										onChange={(e) => handleSellerChange(index, 'price', e.target.value)}
										placeholder="450000"
										required
									/>
								</div>

								<div className="admin-form-group">
									<label>Старая цена (со скидкой)</label>
									<input
										type="number"
										value={seller.oldPrice}
										onChange={(e) => handleSellerChange(index, 'oldPrice', e.target.value)}
										placeholder="520000"
									/>
								</div>

								<div className="admin-form-group">
									<label>Остаток на складе *</label>
									<input
										type="number"
										value={seller.stock}
										onChange={(e) => handleSellerChange(index, 'stock', e.target.value)}
										placeholder="5"
										required
									/>
								</div>

								<div className="admin-form-group">
									<label>Рейтинг</label>
									<input
										type="number"
										step="0.1"
										value={seller.rating}
										onChange={(e) => handleSellerChange(index, 'rating', e.target.value)}
										placeholder="4.8"
									/>
								</div>

								<div className="admin-form-group">
									<label>Дни доставки</label>
									<input
										type="number"
										value={seller.deliveryDays}
										onChange={(e) => handleSellerChange(index, 'deliveryDays', e.target.value)}
										placeholder="3"
									/>
								</div>

								<div className="admin-form-group">
									<label>Мин. заказ</label>
									<input
										type="number"
										value={seller.minOrder}
										onChange={(e) => handleSellerChange(index, 'minOrder', e.target.value)}
										placeholder="1"
									/>
								</div>

								<div className="admin-form-group">
									<label>Кол-во отзывов</label>
									<input
										type="number"
										value={seller.reviews}
										onChange={(e) => handleSellerChange(index, 'reviews', e.target.value)}
										placeholder="0"
									/>
								</div>

								<div className="admin-form-group admin-form-checkbox">
									<label>
										<input
											type="checkbox"
											checked={seller.isVerified}
											onChange={(e) => handleSellerChange(index, 'isVerified', e.target.checked)}
										/>
										Проверенный продавец
									</label>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Кнопки отправки */}
				<div className="admin-form-actions">
					<button type="submit" className="admin-form-submit">
						{isEdit ? 'Сохранить изменения' : 'Создать товар'}
					</button>
					<button type="button" className="admin-form-cancel" onClick={() => navigate('/admin/products')}>
						Отмена
					</button>
				</div>
			</form>
		</div>
	);
}

export default AdminProductForm;