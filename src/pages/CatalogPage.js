import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { getAllModels } from '../data/models';
import { getOffersByModel, getMinPriceForModel, getBestOfferForModel } from '../data/offers';
import { getSellerById } from '../data/sellers';
import { getAllCategories } from '../data/categories';
import useCartStore from '../store/cartStore';
import SearchBar from '../components/SearchBar';
import { generateSearchVariants } from '../utils/searchUtils';
import './styles/CatalogPage.css';

function CatalogPage() {
	const [searchParams] = useSearchParams();
	const [filteredProducts, setFilteredProducts] = useState([]);
	const [searchQuery, setSearchQuery] = useState('');
	const [searchVariants, setSearchVariants] = useState([]);
	const navigate = useNavigate();

	const models = getAllModels();
	const categories = getAllCategories();
	const addItem = useCartStore(state => state.addItem);

	// Функция для сборки полного товара (модель + предложения)
	const buildProduct = (model) => {
		const offers = getOffersByModel(model.id);

		// Обогащаем предложения данными продавцов
		const enrichedOffers = offers.map(offer => {
			const seller = getSellerById(offer.sellerId);
			return {
				...offer,
				seller: seller ? {
					id: seller.id,
					name: seller.name,
					city: seller.city,
					rating: seller.rating,
					isVerified: seller.isVerified
				} : null
			};
		});

		const bestOffer = getBestOfferForModel(model.id);
		const minPrice = getMinPriceForModel(model.id);
		const hasStock = offers.some(o => o.stock > 0 && o.isActive);

		return {
			...model,
			offers: enrichedOffers,
			bestOffer,
			minPrice,
			hasStock
		};
	};

	// Получить все товары с предложениями
	const getAllProductsWithOffers = () => {
		return models.map(model => buildProduct(model));
	};

	const getCategoryCount = (categorySlug) => {
		return models.filter(m => m.category === categorySlug).length;
	};

	const filterProducts = (query) => {
		if (!query.trim()) {
			setFilteredProducts(getAllProductsWithOffers());
			return;
		}

		const lowerQuery = query.toLowerCase().trim();
		const filtered = models.filter(model => {
			const fields = ['name', 'manufacturer', 'category', 'model'];
			return fields.some(field => {
				const value = model[field];
				return value && String(value).toLowerCase().includes(lowerQuery);
			});
		});

		// Собираем полные товары для отфильтрованных моделей
		const filteredWithOffers = filtered.map(model => buildProduct(model));
		setFilteredProducts(filteredWithOffers);
	};

	useEffect(() => {
		const search = searchParams.get('search') || '';
		setSearchQuery(search);
		if (search) {
			const variants = generateSearchVariants(search);
			setSearchVariants(variants);
			filterProducts(search);
		} else {
			setSearchVariants([]);
			setFilteredProducts(getAllProductsWithOffers());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [searchParams]);

	const handleSearch = (query) => {
		setSearchQuery(query);
		if (query) {
			const variants = generateSearchVariants(query);
			setSearchVariants(variants);
		} else {
			setSearchVariants([]);
		}
		filterProducts(query);
	};

	const handleClearSearch = () => {
		setSearchQuery('');
		setSearchVariants([]);
		setFilteredProducts(getAllProductsWithOffers());
		navigate('/catalog');
	};

	const handleAddToCart = (e, product) => {
		e.preventDefault();
		if (product.bestOffer) {
			// Находим продавца для лучшего предложения
			const seller = getSellerById(product.bestOffer.sellerId);
			addItem(product, {
				...product.bestOffer,
				sellerName: seller ? seller.name : 'Продавец'
			});
		}
	};

	const displayProducts = filteredProducts.length > 0 || searchQuery ? filteredProducts : getAllProductsWithOffers();
	const isSearchActive = searchQuery.trim().length > 0;

	return (
		<div className="catalog-page">
			<h2 className="page-title">Каталог запчастей</h2>
			<p className="page-subtitle">Все категории оборудования и запчастей</p>

			<div className="catalog-search-wrapper">
				<SearchBar initialValue={searchQuery} onSearch={handleSearch} />
				<div className="search-controls">
					{isSearchActive && (
						<>
							<span className="search-results-count">
								Найдено: {displayProducts.length} товаров
							</span>
							{searchVariants.length > 0 && searchVariants[0] !== searchQuery.toLowerCase() && (
								<span className="search-variant-hint">
									🔍 Также ищем: {searchVariants.slice(0, 3).join(', ')}
									{searchVariants.length > 3 && ` +${searchVariants.length - 3}`}
								</span>
							)}
							<button className="clear-search-btn" onClick={handleClearSearch}>
								✕ Очистить поиск
							</button>
						</>
					)}
				</div>
			</div>

			<div className="catalog-categories-grid">
				{categories.map((category) => (
					<div key={category.id} className="catalog-category-card">
						<div className="catalog-category-icon">
							{category.icon}
						</div>
						<h3 className="catalog-category-name">{category.name}</h3>
						<span className="catalog-category-count">
							{getCategoryCount(category.slug)} товаров
						</span>
					</div>
				))}
			</div>

			<h3 className="products-title">
				{searchQuery ? `Результаты поиска: "${searchQuery}"` : 'Все товары'}
			</h3>

			{displayProducts.length === 0 ? (
				<div className="no-results">
					<span className="no-results-icon">🔍</span>
					<h3>Ничего не найдено</h3>
					<p>Попробуйте изменить поисковый запрос</p>
					{searchVariants.length > 0 && (
						<p className="no-results-hint">
							Попробуйте поискать: {searchVariants.slice(0, 5).join(', ')}
						</p>
					)}
					<button className="no-results-clear-btn" onClick={handleClearSearch}>
						Показать все товары
					</button>
				</div>
			) : (
				<div className="products-grid">
					{displayProducts.map((product) => {
						const hasMultipleOffers = product.offers ? product.offers.filter(o => o.stock > 0 && o.isActive).length > 1 : 0;
						const bestOffer = product.bestOffer;

						return (
							<Link
								to={`/product/${product.id}`}
								key={product.id}
								className="product-card-link"
							>
								<div className="product-card">
									<div className="product-image">
										<span>{product.image}</span>
									</div>

									<div className="product-info">
										<div className="product-manufacturer">{product.manufacturer}</div>
										<h4 className="product-name">{product.name}</h4>

										<div className="product-prices">
											{bestOffer ? (
												<>
													<span className="product-price">
														от {bestOffer.price.toLocaleString()} ₽
													</span>
													{hasMultipleOffers && (
														<span className="product-offers-count">
															+{product.offers.filter(o => o.stock > 0 && o.isActive).length - 1}
														</span>
													)}
												</>
											) : (
												<span className="product-price out-of-stock">
													Нет в наличии
												</span>
											)}
										</div>

										<div className="product-status">
											{bestOffer ? (
												<span className="status-badge in-stock">
													✅ В наличии ({product.offers.filter(o => o.stock > 0 && o.isActive).length} продавцов)
												</span>
											) : (
												<span className="status-badge out-of-stock">
													❌ Нет в наличии
												</span>
											)}
										</div>

										<button
											className="product-add-to-cart"
											onClick={(e) => handleAddToCart(e, product)}
											disabled={!bestOffer}
										>
											В корзину
										</button>
									</div>
								</div>
							</Link>
						);
					})}
				</div>
			)}
		</div>
	);
}

export default CatalogPage;