import React from 'react';
import { getPopularCategories } from '../data/categories';
import './Categories.css';

function Categories() {
	const popularCategories = getPopularCategories();

	return (
		<section className="categories-section">
			<div className="container">
				<div className="categories-header">
					<h2 className="categories-title">Популярные категории</h2>
					<a href="/catalog" className="categories-view-all">
						Смотреть все →
					</a>
				</div>

				{/* Добавляем уникальный класс для сетки на главной */}
				<div className="popular-categories-grid">
					{popularCategories.map((category) => (
						<div key={category.id} className="category-card">
							<span className="category-badge">Популярное</span>

							<div className="category-image-wrapper">
								<span className="category-image">{category.image || category.icon}</span>
							</div>

							<div className="category-info">
								<div className="category-icon-wrapper">
									<span className="category-icon">{category.icon}</span>
								</div>
								<h3 className="category-name">{category.name}</h3>
								<span className="category-count">{category.count} товаров</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default Categories;