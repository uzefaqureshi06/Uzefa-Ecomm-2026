import { useEffect, useState } from "react";
import "./Products.css";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../redux/actions/products";
import useAuthenticated from "../../hooks/useAuthenticate";
import { useNavigate } from "react-router-dom";
import { createCartProducts } from "../../redux/actions/cart";

function Products() {
  const [showAll, setShowAll] = useState(false);
  const [openCard, setOpenCard] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthenticated();

  const productData = useSelector(
    (state) => state?.products?.products?.products || []
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const handleAddtoCart = (productId) => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    dispatch(
      createCartProducts({
        product: productId,
        user: user._id,
        quantity: 1,
      })
    );
  };

  const visibleProducts = showAll ? productData : productData.slice(0, 4);

  return (
    <section className="products-section">
      <h1 style={{ color: "#ffffff", fontWeight: "600" }} className="at-title">📚 Futuristic Books</h1>

      <div className="cards-container">
        {visibleProducts.map((product) => (
          <div className="cyber-card" key={product._id}>
            {/* IMAGE */}
            <img
              src={product.frontImg}
              alt={product.name}
              className="cyber-img"
            />

            {/* SMALL BUTTON */}
            <button
              className="cyber-toggle-btn"
              onClick={() =>
                setOpenCard(openCard === product._id ? null : product._id)
              }
            >
              ☰
            </button>

            {/* GLASS DETAILS */}
            <div
              className={`cyber-details ${
                openCard === product._id ? "active" : ""
              }`}
            >
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button
                className="cyber-cart-btn"
                onClick={() => handleAddtoCart(product._id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {!showAll && productData.length > 4 && (
        <div className="more-btn-container">
          <button
            className="futuristic-btn"
            onClick={() => setShowAll(true)}
          >
            ✨ View More Books ✨
          </button>
        </div>
      )}
    </section>
  );
}

export default Products;
