import React, { useState } from "react";
import Hero from "./Hero";
import Sidebar from "./Sidebar";
import FiltersBar, { Filters } from "./FiltersBar";
import MealCard, { MealCardProps } from "./MealCard";
import MostSoldMeals from "./MostSoldMeals";


export default function Restaurant() {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: [],  // ← مصفوفة
    price: [],     // ← مصفوفة
  });


  const meals: Array<MealCardProps> = [
    {
      name: "Luxury Steak Dinner",
      image: "/images/restaurant/2.webp",
      rating: 5,
      price: "$$$",
      category: "dinner",
    },
    {
      name: "French Breakfast",
      image: "/images/restaurant/1.webp",
      rating: 4.7,
      price: "$",
      category: "breakfast",
    },
    {
      name: "Moroccan Tagine",
      image: "/images/restaurant/7.webp",
      rating: 4.9,
      price: "$$",
      category: "traditional",
    },
    {
      name: "Chocolate Dessert",
      image: "/images/restaurant/15.webp",
      rating: 4.8,
      price: "$$",
      category: "dessert",
    },
  ];

  const filteredMeals = meals.filter((meal) => {
    const matchesSearch =
      !filters.search ||
      meal.name.toLowerCase().includes(filters.search.toLowerCase());

    const matchesCategory =
      filters.category.length === 0 || filters.category.includes(meal.category ?? "");

    const matchesPrice =
      filters.price.length === 0 || filters.price.includes(meal.price);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
  <div className="w-full bg-white min-h-screen p-6 md:p-10">

    {/* SIDEBAR */}
    <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

    {/* HERO */}
    <Hero onOpenMenu={() => setIsSidebarOpen(true)} />

    {/* Filters */}
    <div className="max-w-6xl mx-auto mt-10">
      <FiltersBar filters={filters} setFilters={setFilters} />
    </div>

    {/* Meals */}
    <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {filteredMeals.map((meal, i) => (
        <MealCard key={meal.name + "-" + i} {...meal} />
      ))}
    </div>

    <MostSoldMeals />

  </div>
);
}