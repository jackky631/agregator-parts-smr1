import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { getAllProducts, getBestOffer } from '../data/products';
import './SearchBar.css';

function SearchBar({ initialValue = '', onSearch }) {
	const [query, setQuery] = useState(initialValue);
	const [suggestions, setSuggestions] = useState([]);
	const [showSuggestions, setShowSuggestions] = useState(false);
	const [selectedIndex, setSelectedIndex] = useState(-1);
	const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
	const wrapperRef = useRef(null);
	const inputRef = useRef(null);
	const navigate = useNavigate();
	const products = getAllProducts();

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
				setShowSuggestions(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	useEffect(() => {
		const trimmedQuery = query.trim();

		if (trimmedQuery.length < 3) {
			setSuggestions([]);
			setShowSuggestions(false);
			return;
		}

		const lowerQuery = trimmedQuery.toLowerCase();

		const matched = products.filter(product => {
			const searchable = [
				product.name,
				product.manufacturer,
				product.category,
				product.model || '',
				product.id.toString()
			].join(' ').toLowerCase();

			return searchable.includes(lowerQuery);
		});

		matched.sort((a, b) => {
			const aName = a.name.toLowerCase();
			const bName = b.name.toLowerCase();
			const aStarts = aName.startsWith(lowerQuery) ? 0 : 1;
			const bStarts = bName.startsWith(lowerQuery) ? 0 : 1;
			return aStarts - bStarts;
		});

		const topSuggestions = matched.slice(0, 5);
		setSuggestions(topSuggestions);
		setShowSuggestions(topSuggestions.length > 0);
		setSelectedIndex(-1);

		if (wrapperRef.current && topSuggestions.length > 0) {
			const rect = wrapperRef.current.getBoundingClientRect();
			setDropdownPosition({
				top: rect.bottom + window.scrollY + 8,
				left: rect.left + window.scrollX,
				width: rect.width
			});
		}
	}, [query, products]);

	const handleSubmit = (e) => {
		e.preventDefault();
		const trimmedQuery = query.trim();
		if (trimmedQuery) {
			setShowSuggestions(false);
			if (onSearch) {
				onSearch(trimmedQuery);
			} else {
				navigate(`/catalog?search=${encodeURIComponent(trimmedQuery)}`);
			}
		}
	};

	const handleClear = () => {
		setQuery('');
		setSuggestions([]);
		setShowSuggestions(false);
		setSelectedIndex(-1);
		if (onSearch) {
			onSearch('');
		} else {
			navigate('/catalog');
		}
		inputRef.current?.focus();
	};

	// Клик на подсказку — ПЕРЕХОД НА КАРТОЧКУ ТОВАРА
	const handleSuggestionClick = (product) => {
		const productId = product.id;

		setShowSuggestions(false);
		setSuggestions([]);
		setQuery(product.name);

		// Переход на страницу товара
		navigate(`/product/${productId}`);
	};

	const handleKeyDown = (e) => {
		if (!showSuggestions) return;

		if (e.key === 'ArrowDown') {
			e.preventDefault();
			setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
		} else if (e.key === 'Enter') {
			e.preventDefault();
			if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
				handleSuggestionClick(suggestions[selectedIndex]);
			} else {
				handleSubmit(e);
			}
		} else if (e.key === 'Escape') {
			setShowSuggestions(false);
		}
	};

	const highlightMatch = (text, query) => {
		const lowerText = text.toLowerCase();
		const lowerQuery = query.toLowerCase();
		const index = lowerText.indexOf(lowerQuery);

		if (index === -1) return text;

		return (
			<>
				{text.slice(0, index)}
				<span className="highlight-text">{text.slice(index, index + query.length)}</span>
				{text.slice(index + query.length)}
			</>
		);
	};

	const renderSuggestions = () => {
		if (!showSuggestions || suggestions.length === 0) return null;

		return createPortal(
			<div
				className="suggestions-dropdown-portal"
				style={{
					position: 'absolute',
					top: dropdownPosition.top,
					left: dropdownPosition.left,
					width: dropdownPosition.width,
					background: '#0a1a22',
					border: '2px solid rgba(249, 108, 10, 0.2)',
					borderRadius: '12px',
					boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
					overflow: 'hidden',
					zIndex: 999999,
					maxHeight: '400px',
					overflowY: 'auto'
				}}
			>
				<div className="suggestions-header">
					<span className="suggestions-title">Товары</span>
					<span className="suggestions-count">{suggestions.length} результатов</span>
				</div>
				{suggestions.map((product, index) => {
					const bestOffer = getBestOffer(product.sellers);
					return (
						<div
							key={product.id}
							className={`suggestion-item ${index === selectedIndex ? 'active' : ''}`}
							onMouseDown={(e) => {
								e.preventDefault();
								handleSuggestionClick(product);
							}}
							onMouseEnter={() => setSelectedIndex(index)}
							style={{ cursor: 'pointer' }}
						>
							<div className="suggestion-image">
								<span>{product.image}</span>
							</div>
							<div className="suggestion-info">
								<div className="suggestion-name">
									{highlightMatch(product.name, query)}
								</div>
								<div className="suggestion-details">
									<span className="suggestion-manufacturer">{product.manufacturer}</span>
									{bestOffer && (
										<span className="suggestion-price">
											от {bestOffer.price.toLocaleString()} ₽
										</span>
									)}
								</div>
							</div>
							{bestOffer && bestOffer.stock > 0 && (
								<span className="suggestion-stock">В наличии</span>
							)}
						</div>
					);
				})}
			</div>,
			document.body
		);
	};

	return (
		<>
			<div className="search-wrapper" ref={wrapperRef}>
				<form className="search-bar" onSubmit={handleSubmit}>
					<input
						ref={inputRef}
						type="text"
						className="search-bar-input"
						placeholder="Поиск по названию, производителю..."
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onFocus={() => {
							if (query.trim().length >= 3 && suggestions.length > 0) {
								setShowSuggestions(true);
								if (wrapperRef.current) {
									const rect = wrapperRef.current.getBoundingClientRect();
									setDropdownPosition({
										top: rect.bottom + window.scrollY + 8,
										left: rect.left + window.scrollX,
										width: rect.width
									});
								}
							}
						}}
						onKeyDown={handleKeyDown}
						autoComplete="off"
					/>

					{query && (
						<button
							type="button"
							className="search-bar-clear"
							onClick={handleClear}
							aria-label="Очистить поиск"
						>
							✕
						</button>
					)}

					<button type="submit" className="search-bar-btn">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<circle cx="11" cy="11" r="8" />
							<line x1="21" y1="21" x2="16.65" y2="16.65" />
						</svg>
					</button>
				</form>
			</div>

			{renderSuggestions()}
		</>
	);
}

export default SearchBar;