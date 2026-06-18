import { getModelById } from '../data/models';
import { getOffersByModel, getBestOfferForModel, getMinPriceForModel } from '../data/offers';
import { getSellerById } from '../data/sellers';

// Собрать полный товар (модель + предложения продавцов)
export const buildProduct = (modelId) => {
	const model = getModelById(modelId);
	if (!model) return null;

	const offers = getOffersByModel(modelId);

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

	const bestOffer = getBestOfferForModel(modelId);
	const minPrice = getMinPriceForModel(modelId);

	return {
		...model,
		offers: enrichedOffers,
		bestOffer,
		minPrice,
		hasStock: offers.some(o => o.stock > 0 && o.isActive)
	};
};

// Собрать все товары
export const buildAllProducts = () => {
	const models = require('../data/models').default || require('../data/models').getAllModels();
	const allModels = models.getAllModels ? models.getAllModels() : models;
	return allModels.map(model => buildProduct(model.id));
};

// Получить товары по категории
export const buildProductsByCategory = (category) => {
	const models = require('../data/models').default || require('../data/models').getAllModels();
	const allModels = models.getAllModels ? models.getAllModels() : models;
	return allModels
		.filter(model => model.category === category)
		.map(model => buildProduct(model.id));
};