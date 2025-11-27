import React from "react";
// import ReactDOM from "react-dom/client";
import { createRoot } from "react-dom/client";

import { useState, useEffect } from "react";
import "./index.css";

const pizzaData = [
	{
		name: "Focaccia",
		ingredients: "Bread with italian olive oil and rosemary",
		price: 6,
		photoName: "pizzas/focaccia.jpg",
		soldOut: false,
	},
	{
		name: "Pizza Margherita",
		ingredients: "Tomato and mozarella",
		price: 10,
		photoName: "pizzas/margherita.jpg",
		soldOut: false,
	},
	{
		name: "Pizza Spinaci",
		ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
		price: 12,
		photoName: "pizzas/spinaci.jpg",
		soldOut: false,
	},
	{
		name: "Pizza Funghi",
		ingredients: "Tomato, mozarella, mushrooms, and onion",
		price: 12,
		photoName: "pizzas/funghi.jpg",
		soldOut: false,
	},
	{
		name: "Pizza Salamino",
		ingredients: "Tomato, mozarella, and pepperoni",
		price: 15,
		photoName: "pizzas/salamino.jpg",
		soldOut: true,
	},
	{
		name: "Pizza Prosciutto",
		ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
		price: 18,
		photoName: "pizzas/prosciutto.jpg",
		soldOut: false,
	},
];

function App() {
	return (
		<div className='container'>
			<Header />
			<Menu />
			<Footer />
		</div>
	);
}

function Header() {
	return (
		<header className='header'>
			<h1>Fast React Pizza Co.</h1>
		</header>
	);
}

function Menu() {
	const pizzas = pizzaData;
	const numPizzas = pizzas.length;
	return (
		<main className='menu'>
			<h2>Our menu</h2>

			{numPizzas > 0 ? (
				<>
					<p>
						Authentic Italian cuisine. 6 creative dishes to choose from. All
						from our stone oven, all organic, all delicious.
					</p>
					<ul className='pizzas'>
						{pizzaData.map((pizza) => (
							<Pizza pizzaObj={pizza} key={pizza.name}></Pizza>
						))}
					</ul>
				</>
			) : (
				<p>
					We're currently updating our menu. Please visit our restaurant and
					website later.
				</p>
			)}
		</main>
	);
}

function Pizza({ pizzaObj }) {
	console.log(pizzaObj);
	// if (pizzaObj.soldOut) return null;
	return (
		<li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
			<img src={pizzaObj.photoName} alt={pizzaObj.name} />
			<div>
				<h2>{pizzaObj.name}</h2>
				<p>{pizzaObj.ingredients}</p>
				<span>{pizzaObj.soldOut ? "SOLD OUT" : pizzaObj.price}</span>
			</div>
		</li>
	);
}

function Footer() {
	const [currentTime, setCurrentTime] = useState(new Date());

	useEffect(() => {
		const intervalId = setInterval(() => {
			setCurrentTime(new Date());
		}, 1000);

		return () => {
			clearInterval(intervalId);
		};
	}, []);

	const hour = currentTime.getHours();
	const openHour = 12;
	const closeHour = 22;
	const isOpen = hour >= openHour && hour < closeHour;
	const pizzas = pizzaData;
	const numPizzas = pizzas.length;

	return (
		<footer className='footer'>
			<p style={{ textAlign: "center" }}>
				The current time is:{" "}
				{currentTime.toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit",
					second: "2-digit",
					hour12: false,
				})}
			</p>

			{isOpen && numPizzas > 0 ? (
				<Order closeHour={closeHour} openHour={openHour} />
			) : (
				<p>
					We are closed. Our normal business hours are between {openHour}:00 and{" "}
					{closeHour}:00.
				</p>
			)}
		</footer>
	);

	function Order({ closeHour, openHour }) {
		return (
			<div className='order'>
				<p>
					We're open from {openHour}:00 to {closeHour}:00. Come visit us or
					order online.
				</p>
				<button className='btn'>Order</button>
			</div>
		);
	}
}

const root = createRoot(document.getElementById("root"));
root.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
);
