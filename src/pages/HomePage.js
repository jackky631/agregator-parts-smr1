import React from 'react';
import Categories from '../components/Categories';
import SearchBar from '../components/SearchBar';
import './styles/HomePage.css';

function HomePage() {
	return (
		<div className="page home-page">
			<section className="hero">
				<div className="container hero-container">
					<div className="hero-image">
						<div className="hero-image-placeholder">
							<span>🖼️</span>
							<p>Изображение спецтехники</p>
						</div>
					</div>

					<div className="hero-content">
						<h1 className="hero-title">
							Запчасти и оборудование ГНБ <br />
							<span className="highlight">в наличии</span>
						</h1>

						<SearchBar />
					</div>
				</div>
			</section>

			<Categories />
		</div>
	);
}

export default HomePage;