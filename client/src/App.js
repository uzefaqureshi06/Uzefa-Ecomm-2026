import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import CategoryProducts from "./components/products/CategoryProducts";
import Auth from "./components/auth/Auth";
import useAuthenticated from "./hooks/useAuthenticate";
import "./App.css";
import Home from "./components/Home";
import Checkout from "./components/payment/Checkout";
import Success from "./components/payment/Success";

function App() {
  const { isAuthenticated } = useAuthenticated();

  return (
    <>
      {/* TOP */}
      <Navbar />

      {/* PAGES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryId" element={<CategoryProducts />} />
        <Route
          path="/auth"
          element={!isAuthenticated ? <Auth /> : <Navigate to="/" />}
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
      </Routes>

      {/* BOTTOM */}
      <Footer />
    </>
  );
}

export default App;
