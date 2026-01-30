import { useSelector } from "react-redux";

const CartBadge = () => {
  const totalQuantity = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  return (
    <div className="relative">
      {/* CART ICON */}
      <div className="text-xl cursor-pointer">🛒</div>

      {/* BADGE */}
      {totalQuantity > 0 && (
        <span
          className="
            absolute -top-2 -right-2
            bg-red-500 text-white
            text-[10px]
            w-5 h-5
            flex items-center justify-center
            rounded-full
          "
        >
          {totalQuantity}
        </span>
      )}
    </div>
  );
};

export default CartBadge;
