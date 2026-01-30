import { Link } from "react-router-dom";
import CartBadge from "../components/CartBadge";
import { useLocation } from "react-router-dom";

const Navbar = ({ setSearchText }) => {
  const location = useLocation();

  return (
    <nav className="bg-white border-b sticky top-0 z-50 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap justify-between items-center gap-3">
        {/* Left */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
          <Link
            to="/"
            className="text-xl sm:text-2xl font-black text-gray-900 whitespace-nowrap"
          >
            Eat<span className="text-orange-500">Well</span>
          </Link>

          <Link
            to="/"
            className="text-xs sm:text-sm font-bold text-gray-600 hover:text-orange-500 transition"
          >
            Home
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto justify-end">
          {location.pathname === "/" && (
            <input
              type="text"
              placeholder="Search food..."
              onChange={(e) => setSearchText(e.target.value)}
              className="
                w-full md:w-56 lg:w-64
                px-3 sm:px-4
                py-2
                text-xs sm:text-sm
                border rounded-lg
                focus:outline-none focus:ring-2 focus:ring-orange-400
              "
            />
          )}

          <Link
            to="/cart"
            className="p-2 sm:p-3 bg-gray-100 rounded-full hover:bg-orange-100 transition-colors shrink-0"
          >
            <CartBadge />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
