import React, { useEffect, useState, Suspense } from "react";

const FoodCard = React.lazy(() => import("../components/FoodCard"));
const Footer = React.lazy(() => import("../components/Footer"));

const Loader = () => (
  <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
    <div className="flex gap-2">
      <div className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-bounce"></div>
      <div className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-.3s]"></div>
      <div className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-.5s]"></div>
    </div>
    <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">
      Loading Cuisines
    </p>
  </div>
);

const Home = ({ searchText }) => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then((res) => res.json())
      .then((data) => setMeals(data.meals || []))
      .catch(console.error);
  }, []);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div className="bg-[#FCFCFB] min-h-screen flex flex-col">
      <div className="flex-1">
        {/* ================= HERO (ULTRA-COMPACT) ================= */}
        <section className="bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-25 sm:h-30 flex flex-col justify-center">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-1 md:gap-4">
              <div>
                <span className="text-orange-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Fresh & Fast
                </span>
                <h1 className="text-xl sm:text-2xl font-black leading-tight">
                  Delicious meals delivered
                </h1>
              </div>
              <p className="text-slate-400 text-[11px] sm:text-xs max-w-70 md:mb-1">
                The best dishes from top chefs, delivered hot to your doorstep.
              </p>
            </div>
          </div>
        </section>

        {/* ================= CONTENT ================= */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
            <div className="relative w-fit">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Popular Dishes
              </h2>
              <div className="absolute -bottom-2 left-0 w-10 h-1 bg-orange-500 rounded-full"></div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full w-fit">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                {filteredMeals.length} Available Now
              </span>
            </div>
          </div>

          <Suspense fallback={<Loader />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {filteredMeals.map((meal) => (
                <div key={meal.idMeal} className="group cursor-pointer">
                  <FoodCard meal={meal} />
                </div>
              ))}
            </div>
            {filteredMeals.length === 0 && (
              <p className="text-center text-gray-400 mt-10 text-sm">
                No dishes found 🍽️
              </p>
            )}
          </Suspense>
        </div>
      </div>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Home;
