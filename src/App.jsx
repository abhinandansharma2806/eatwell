import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/NavBar";
import { useState } from "react";
import { Toaster } from "react-hot-toast"; // ✅ add this

function App() {
  const [searchText, setSearchText] = useState("");

  return (
    <BrowserRouter>
      {/* ✅ GLOBAL TOASTER (mount once only) */}
      <Toaster position="top-right" reverseOrder={false} />

      <Navbar setSearchText={setSearchText} />

      <Routes>
        <Route path="/" element={<Home searchText={searchText} />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
