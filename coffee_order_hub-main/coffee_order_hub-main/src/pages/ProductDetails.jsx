import React, { useState, useEffect } from "react";
import { ChevronLeft, Heart } from "lucide-react";
import { NavLink, useParams, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useFavorites } from "./FavoritesContext";

import Misto from "../assets/Caffe Misto.jpg";
import Americano from "../assets/Caffè_Americano.jpg";
import CaffeLatte from "../assets/CaffeLatte.jpg";
import cappuccino from "../assets/capuccino.jpg";

import Coldbrew from "../assets/Coldbrew.jpg";
import IcedCaffeMocha from "../assets/IcedCaffeMocha.jpg";
import IcedFlatWhite from "../assets/IcedFlatWhite.jpg";
import IcedCaffeLatte from "../assets/IcedCaffeLatte.jpg";

import CaramelRibbon from "../assets/CaramelRibbon.jpg";
import VanillaBeanCreme from "../assets/VanillaBeanCreme.jpg";
import MatchaCreme from "../assets/MatchaCreme.jpg";
import MochaCookieCrumble from "../assets/MochaCookieCrumble.jpg";

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [selectedFlavor, setSelectedFlavor] = useState(null);
  const [selectedSize, setSelectedSize] = useState("S");

  const navigate = useNavigate();
  const { id } = useParams();

  const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useFavorites(); 

  const products = [
    { id: 1, name: "Caffè Misto", desc: "Caffè Misto is a simple and comforting coffee made with equal parts brewed coffee and steamed milk, creating a smooth, balanced flavor that is less intense than a latte.", img: Misto, price: 120 },
    { id: 2, name: "Caffè Americano", desc: " Caffè Americano is a simple espresso drink made with two ingredients: rich espresso shots and hot water.", img: Americano, price: 120 },
    { id: 3, name: "Caffe Latte", desc: "Caffè Latte is a smooth, creamy coffee drink made with two main ingredients: rich espresso and steamed milk, topped with a light layer of foam.", img: CaffeLatte, price: 120 },
    { id: 4, name: "Cappuccino", desc: "Cappuccino is a classic coffee drink made with a shot of espresso, steamed milk, and a thick, airy layer of milk foam. It is often described as rich, velvety, and balanced.", img: cappuccino, price: 120 },
   
    { id: 5, name: "Cold Brew", desc: "Iced Brew, or Cold Brew, is a super-smooth, small-batch coffee made by steeping grounds in cool water for 20 hours, resulting in a naturally sweet, low-acidity drink.", img: Coldbrew, price: 140 },
    { id: 6, name: "Iced Caffe Mocha", desc: "Iced Caffè Latte is a chilled coffee drink made with bold espresso, milk, and served over ice. ", img: IcedCaffeMocha, price: 140 },
    { id: 7, name: "Iced Flat White", desc: "Caffè Mocha is a cold coffee beverage made with rich, full-bodied espresso, bittersweet mocha sauce, and milk, all mixed with ice.", img: IcedFlatWhite, price: 140 },
    { id: 8, name: "Iced Caffe Latte", desc: "Iced flat white is made with smooth ristretto shots of espresso, whole milk, and ice, creating a balanced and bold coffee flavor with a less creamy, more cohesive consistency than a latte.", img: IcedCaffeLatte, price: 140 },

    { id: 9, name: "Caramel Ribbon Crunch", desc: "Caramel Ribbon Crunch Frappuccino at home! Made with a homemade caramel sauce, caramel-flavoured instant coffee, topped with whipped cream, caramel sauce, and toffee bits.", img: CaramelRibbon, price: 130 },
    { id: 10, name: "Vanilla Bean Creme", desc: "Vanilla Bean Latte is a creamy and rich espresso beverage made with espresso, steamed milk, and vanilla syrup, often topped with a frothy layer of milk foam. ", img: VanillaBeanCreme, price: 130 },
    { id: 11, name: "Matcha Creme", desc: "Matcha Crème Frappuccino is a blended drink made with sweetened matcha green tea powder, milk, and ice, topped with sweetened whipped cream.", img: MatchaCreme, price: 130 },
    { id: 12, name: "Mocha Cookie Crumble", desc: "Mocha Cookie Crumble Frappuccino is a blended coffee drink with layers of mocha sauce, Frappuccino chips, and cookie crumbles, finished with vanilla whipped cream and mocha drizzle.", img: MochaCookieCrumble, price: 130 },
  ];

  const product = products.find((item) => item.id === parseInt(id));
  if (!product) return <p className="text-center mt-10 text-black">Product not found</p>;

  const flavors = ["Chocolate", "Almond", "Vanilla"];
  const sizes = ["S", "M", "L"];
  const sizeMap = { S: "Small", M: "Medium", L: "Large" };
  const sizePrices = { S: 0, M: 20, L: 40 };
  const computedPrice = product.price + (sizePrices[selectedSize] || 0);

  const toggleFavorite = () => {
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
      toast(`${product.name} removed from favorites`, { icon: "💔" });
    } else {
      addToFavorites(product);
      toast(`${product.name} added to favorites`, { icon: "❤️" });
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = cart.findIndex(
      (item) =>
        item.id === product.id &&
        item.size === sizeMap[selectedSize] &&
        item.flavor === selectedFlavor
    );

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity,
        flavor: selectedFlavor,
        size: sizeMap[selectedSize],
        price: computedPrice,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    toast.success(`${product.name} added to cart!`, {
      style: { background: "black", color: "white", fontSize: "18px" },
    });
  };

  return (
    <section className="min-h-screen bg-[#C7AD7F]">
    
      <div className="relative w-full max-w-2xl mx-auto h-[43vh] sm:h-[65vh]">
        <NavLink to="/menu" className="absolute left-4 sm:left-10 top-6 z-10">
          <ChevronLeft size={50} className="text-black" />
        </NavLink>

        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover object-top rounded-b-3xl"
        />

        <button
          onClick={toggleFavorite}
          className="absolute right-4 sm:right-10 top-6 z-10"
        >
          <Heart
            size={40}
            className={`transition-colors ${isFavorite(product.id) ? "fill-black text-black" : "text-black"}`}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="bg-white max-w-2xl mx-auto -mt-10 sm:-mt-16 rounded-t-3xl p-6 sm:p-10 relative z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl sm:text-4xl font-semibold text-black">{product.name}</h1>
          <span className="text-2xl sm:text-3xl text-black">₱ {computedPrice}</span>
        </div>

        <p className="text-black text-sm sm:text-base mt-3 leading-relaxed border-b pb-4">{product.desc}</p>

        {/* Flavors */}
        <h2 className="mt-5 mb-3 text-2xl sm:text-xl text-black">Flavor</h2>
        <div className="flex gap-4 flex-wrap border-b pb-5">
          {flavors.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFlavor(f)}
              className={`px-5 py-1 rounded-full border-2 text-lg sm:text-base transition-colors ${
                selectedFlavor === f ? "bg-black text-white" : "text-black border-black hover:bg-gray-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between mt-5 border-b pb-10">
          <h2 className="text-2xl sm:text-xl text-black">Quantity</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              className="text-black text-3xl font-bold px-6 sm:px-5 py-1 transition"
            >
              -
            </button>
            <span className="text-lg sm:text-xl font-medium text-black">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-black text-3xl font-bold px-6 sm:px-5 py-1 transition"
            >
              +
            </button>
          </div>
        </div>

        {/* Size */}
        <h2 className="mt-5 mb-3 text-2xl sm:text-xl text-black">Size</h2>
        <div className="flex items-center gap-4">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`px-3 py-1 rounded-lg font-semibold border-2 text-2xl sm:text-base transition-colors ${
                selectedSize === s ? "bg-black text-white" : "text-black border-black hover:bg-gray-100"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-[#C0A16B] text-black py-3 mt-10 text-3xl sm:text-xl font-semibold border-2 hover:opacity-90 transition"
        >
          Add to Cart
        </button>
      </div>
    </section>
  );

}
