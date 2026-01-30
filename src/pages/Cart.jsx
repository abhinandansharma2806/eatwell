import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import toast from "react-hot-toast"; // ✅ only toast, no Toaster

const Cart = () => {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemoveItem = (item) => {
    if (item.quantity > 1) {
      toast.success(`Quantity decreased for ${item.strMeal}`, {
        icon: "➖",
        style: { borderRadius: "10px", background: "#333", color: "#fff" },
      });
    } else {
      toast.error(`${item.strMeal} removed from cart`, {
        icon: "🗑️",
        style: { borderRadius: "10px", background: "#333", color: "#fff" },
      });
    }

    dispatch(removeFromCart(item.idMeal));
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      toast.success("Cart cleared successfully");
      dispatch(clearCart());
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Add some delicious meals to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8 sm:py-10 px-3 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 sm:mb-8">
          Shopping Cart
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.idMeal}
                className="flex flex-col sm:flex-row items-center bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition gap-4"
              >
                <img
                  src={item.strMealThumb}
                  alt={item.name}
                  className="w-full sm:w-24 h-40 sm:h-24 rounded-lg object-cover bg-gray-100"
                />

                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-base sm:text-lg font-bold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm mb-1 sm:mb-2">
                    Quantity: {item.quantity}
                  </p>
                  <p className="text-orange-600 font-bold text-base sm:text-lg">
                    ₹{item.totalPrice}
                  </p>
                </div>

                <button
                  onClick={() => handleRemoveItem(item)}
                  className="p-2 sm:p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-1">
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 lg:sticky lg:top-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
                Order Summary
              </h3>

              <div className="space-y-2 sm:space-y-3 pb-4 border-b text-sm sm:text-base">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="text-green-600">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 mb-5">
                <span className="font-bold text-sm sm:text-lg">
                  Total Amount
                </span>
                <span className="text-xl sm:text-2xl font-black text-gray-900">
                  ₹{totalAmount}
                </span>
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 sm:py-3 rounded-lg transition-all text-sm sm:text-base mb-3">
                Proceed to Checkout
              </button>

              <button
                onClick={handleClearCart}
                className="w-full text-gray-400 hover:text-red-500 text-xs sm:text-sm font-medium transition-colors"
              >
                Clear All Items
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
