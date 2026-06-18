import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
	persist(
		(set, get) => ({
			items: [],
			totalItems: 0,
			totalPrice: 0,

			addItem: (product, seller, quantity = 1) => {
				const { items } = get();

				const existingIndex = items.findIndex(
					item => item.productId === product.id && item.sellerId === seller.id
				);

				let newItems;
				if (existingIndex !== -1) {
					newItems = [...items];
					newItems[existingIndex].quantity += quantity;
				} else {
					newItems = [
						...items,
						{
							productId: product.id,
							productName: product.name,
							productImage: product.image,
							productSku: product.sku,
							sellerId: seller.id,
							sellerName: seller.name,
							price: seller.price,
							quantity: quantity,
							maxStock: seller.stock
						}
					];
				}

				const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
				const totalPrice = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

				set({ items: newItems, totalItems, totalPrice });
			},

			removeItem: (productId, sellerId) => {
				const { items } = get();
				const newItems = items.filter(
					item => !(item.productId === productId && item.sellerId === sellerId)
				);

				const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
				const totalPrice = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

				set({ items: newItems, totalItems, totalPrice });
			},

			updateQuantity: (productId, sellerId, quantity) => {
				const { items } = get();

				if (quantity <= 0) {
					get().removeItem(productId, sellerId);
					return;
				}

				const newItems = items.map(item => {
					if (item.productId === productId && item.sellerId === sellerId) {
						return { ...item, quantity };
					}
					return item;
				});

				const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
				const totalPrice = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

				set({ items: newItems, totalItems, totalPrice });
			},

			clearCart: () => {
				set({ items: [], totalItems: 0, totalPrice: 0 });
			},

			isInCart: (productId, sellerId) => {
				const { items } = get();
				return items.some(item => item.productId === productId && item.sellerId === sellerId);
			},

			getItemQuantity: (productId, sellerId) => {
				const { items } = get();
				const item = items.find(item => item.productId === productId && item.sellerId === sellerId);
				return item ? item.quantity : 0;
			}
		}),
		{
			name: 'cart-storage',
		}
	)
);

export default useCartStore;