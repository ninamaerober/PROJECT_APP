
import React, { useState } from "react";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router";
import Navigation from "./Navigation";
import Logo from "../assets/logo.png";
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


export default function ProductSection() {
  const [activeTab, setActiveTab] = useState("Hot Coffee");
  const navigate = useNavigate();
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();

  const products = [
    { id: 1, name: "Caffè Misto", desc: "Fresh-brewed coffee and steamed milk.", img: Misto, category: "Hot Coffee" },
    { id: 2, name: "Caffè Americano", desc: "Espresso with shots topped with hot water.", img: Americano, category: "Hot Coffee" },
    { id: 3, name: "Caffe Latte", desc: "Steamed milk and a light layer of foam.", img: CaffeLatte, category: "Hot Coffee" },
    { id: 4, name: "Cappuccino", desc: "Espresso and frothed milk.", img: cappuccino, category: "Hot Coffee" },
    
    { id: 5, name: "Cold Brew", desc: "Coarse ground coffee that's cool filtered water.", img: Coldbrew, category: "Cold Coffee" },
    { id: 6, name: "Iced Caffe Mocha", desc: "Made with espresso, milk and ice.", img: IcedCaffeMocha, category: "Cold Coffee" },
    { id: 7, name: "Iced Flat White", desc: "Made with espresso, bittersweet mocha sauce, and milk.", img: IcedFlatWhite, category: "Cold Coffee" },
    { id: 8, name: "Iced Caffe Latte", desc: "Espresso to milk compared to on iced latte.", img: IcedCaffeLatte, category: "Cold Coffee" },

    { id: 9, name: "Caramel Ribbon Crunch",  img: CaramelRibbon, category: "Frappuccino" },
    { id: 10, name: "Vanilla Bean Creme", img: VanillaBeanCreme, category: "Frappuccino" },
    { id: 11, name: "Matcha Creme", img: MatchaCreme, category: "Frappuccino" },
    { id: 12, name: "Mocha Cookie Crumble", img: MochaCookieCrumble, category: "Frappuccino" },

  ];

  const filtered = products.filter((p) => p.category === activeTab);

  const toggleFavorite = (e, item) => {
    e.stopPropagation();

    const isLiked = favorites.some((f) => f.id === item.id);

    if (isLiked) {
      removeFromFavorites(item.id);
    } else {
      addToFavorites(item);
    }
  };

  return (
    <section className="min-h-screen bg-[#C7AD7F] px-4 sm:px-6 py-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold text-black m-2">Hi, Rober</h1>
          <p className="text-lg text-black m-3">Good ideas start with coffee.</p>
        </div>
        <img src={Logo} alt="Logo" className="w-20 h-20 object-cover" />
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mt-6 mb-10">
        {["Hot Coffee", "Cold Coffee", "Frappuccino"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 rounded-2xl border-2 text-black ${
              activeTab === tab ? "bg-[#8B4411]" : "bg-white border-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filtered.map((item) => {
          const isLiked = favorites.some((f) => f.id === item.id);

          return (
            <div
              key={item.id}
              onClick={() => navigate(`/product/${item.id}`)}
              className="border-2 shadow-md relative overflow-hidden bg-white rounded-xl hover:scale-105 transition cursor-pointer"
            >
              <img src={item.img} className="w-full h-40 object-cover" />

              {/* Favorite Button */}
              <button
                onClick={(e) => toggleFavorite(e, item)}
                className="absolute top-3 right-3 z-10"
              >
                <Heart
                  size={28}
                  className={isLiked ? "fill-black text-black" : "text-black"}
                />
              </button>

              <div className="p-3">
                <h3 className="font-semibold text-lg truncate">{item.name}</h3>
                <p className="text-sm mt-1 line-clamp-2">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <Navigation />
    </section>
  );
}

