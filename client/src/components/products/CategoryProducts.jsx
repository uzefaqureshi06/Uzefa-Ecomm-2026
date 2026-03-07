import { Link, useNavigate, useParams } from "react-router-dom";
import "./CategoryProducts.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getProducts } from "../../redux/actions/products";
import useAuthenticated from "../../hooks/useAuthenticate";
import { ArrowBigLeft } from "lucide-react";
import { createCartProducts } from "../../redux/actions/cart";

function CategoryProducts() {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthenticated();

  const [activeCard, setActiveCard] = useState(null);

  const productData = useSelector(
    (state) => state?.products?.products?.products || [],
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const categoryProducts = productData.filter(
    (product) => product.category && product.category._id === categoryId,
  );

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
      }),
    );
  };

  /* 🔹 BANNERS (UNCHANGED) */
  const banners = {
    "693d939ae12a766a49cd4345": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769920292/uefa_bqot6m.jpg",
    },
    "693d9312e12a766a49cd433d": {
      image:
        "https://thediaryofareader.com/wp-content/uploads/2024/05/dark-romance-1024x257.png",
    },
    "693d93cde12a766a49cd4349": {
      image:
        "https://t4.ftcdn.net/jpg/09/59/85/15/360_F_959851591_a8zeRwsrltQGld71Qt6JzwCFFiTytjML.jpg",
    },
    "693d93b2e12a766a49cd4347": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769920292/uefa_bqot6m.jpg",
    },
    "693d9378e12a766a49cd4343": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769924649/NT_342_qlg6ig.jpg",
    },
    "693d935ee12a766a49cd4341": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769926063/Darkbright-Abby-kane-_cai92m.jpg",
    },
    "693d9341e12a766a49cd433f": {
      image:
        "https://arapahoelibraries.org/wp-content/uploads/sites/28/2019/03/Blog-Banner-Image-1000x300-Arapahoe-Libraries-12.png",
    },
  };

  const banner = banners[categoryId];

  return (
    <>
      {banner && (
        <div
          className="category-banner"
          style={{ backgroundImage: `url(${banner.image})` }}
        >
          <div className="overlay"></div>
        </div>
      )}

      {/* ✅ BACK BUTTON — BELOW BANNER, ABOVE CARDS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "16px 24px",
        }}
      >
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",

            padding: "10px 22px",
            borderRadius: "30px",

            background: "linear-gradient(135deg, #7f00ff, #b266ff)",
            color: "#fff",
            textDecoration: "none",

            fontSize: "14px",
            fontWeight: "500",
            letterSpacing: "0.5px",

            boxShadow: "0 0 14px rgba(178,102,255,0.7)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateX(-4px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateX(0)";
          }}
        >
          <ArrowBigLeft size={20} />
          Back
        </Link>
      </div>

      <section className="products-section">
        <div className="cards-container">
          {categoryProducts.map((item) => (
            <div
              className="image-card"
              key={item._id}
              onClick={() =>
                setActiveCard(activeCard === item._id ? null : item._id)
              }
            >
              {/* IMAGE */}
              <img src={item.frontImg} alt={item.name} />

              {/* FUTURISTIC ARROW BUTTON */}
              <button className="view-btn">
                <i class="fa-solid fa-eye" id="eye"></i>
              </button>

              {/* INFO CARD */}
              <div
                className={`info-card ${activeCard === item._id ? "show" : ""}`}
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="line-clamp-1">{item.name}</h3>
                <p>₹ {item.price}</p>

                <button
                  className="add-cart"
                  onClick={() => handleAddtoCart(item._id)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default CategoryProducts;
