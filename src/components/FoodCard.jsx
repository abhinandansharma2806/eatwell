import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast"; // ✅ added

const FoodCard = ({ meal }) => {
  const dispatch = useDispatch();
  const item = useSelector((state) => state.cart.items);
  const [added, setAdded] = useState(false);

  const price = Math.floor(Math.random() * 200) + 100;

  const addHandler = () => {
    // ✅ fire toast FIRST
    const existingItem = item.find((i) => i.idMeal === meal.idMeal);

    if (existingItem) {
      toast.success(`Quantity of ${meal.strMeal} increased`);
    } else {
      toast.success(`${meal.strMeal} added to cart 🛒`);
    }

    // ✅ then dispatch
    dispatch(addToCart({ meal, price }));

    setAdded(true);
    setTimeout(() => setAdded(false), 700);
  };

  return (
    <div
      className="
        w-full
        max-w-xs sm:max-w-sm md:max-w-md
        mx-auto
        rounded-xl
        overflow-hidden
        shadow-md hover:shadow-xl
        transition-all duration-300
        bg-white
      "
    >
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-36 sm:h-40 md:h-44 lg:h-48 object-cover"
      />

      <div className="p-3 sm:p-4 md:p-5">
        <h3 className="text-base sm:text-lg md:text-xl font-semibold line-clamp-1">
          {meal.strMeal}
        </h3>

        <div className="flex justify-between items-center mt-3 sm:mt-4">
          <span className="font-bold text-sm sm:text-base md:text-lg">
            ₹{price}
          </span>

          <button
            onClick={addHandler}
            className={`
              px-3 sm:px-4 md:px-5
              py-1.5 sm:py-2
              text-xs sm:text-sm md:text-base
              rounded-lg
              transition-all duration-300
              text-white
              ${added ? "bg-green-500 scale-110" : "bg-red-500 hover:scale-105"}
            `}
          >
            {added ? "Added ✓" : "Add +"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
