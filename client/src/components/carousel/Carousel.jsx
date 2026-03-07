import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Carousel.css";

const CarouselPage = () => {
  const heroRef = useRef(null);
  const bestRef = useRef(null);
  const navigate = useNavigate();

  let isDown = false;
  let startX;
  let scrollLeft;

  const startDrag = (e, ref) => {
    isDown = true;
    startX = e.pageX - ref.current.offsetLeft;
    scrollLeft = ref.current.scrollLeft;
  };

  const stopDrag = () => {
    isDown = false;
  };

  const drag = (e, ref) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX) * 2;
    ref.current.scrollLeft = scrollLeft - walk;
  };

  // 👉 HERO RIGHT ARROW (UPDATED – SLIDE BY SLIDE)
  const scrollHeroRight = () => {
    const slider = heroRef.current;
    const slide = slider.querySelector(".hero-slide");
    const slideWidth = slide.offsetWidth;

    if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 5) {
      // 👈 go back to first slide
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: slideWidth, behavior: "smooth" });
    }
  };

  // 👉 BEST SELLER RIGHT ARROW (UPDATED – CARD BY CARD)
  const scrollBestRight = () => {
    const slider = bestRef.current;
    const card = slider.querySelector(".best-card");
    const cardWidth = card.offsetWidth + 20;

    if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 5) {
      // 👈 back to first card
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  // 👉 BUY NOW
  const handleBuyNow = () => {
    navigate("/cart");
  };

  return (
    <div className="page-wrapper">
      {/* ================= HERO SLIDER ================= */}
      <div
        className="hero-slider"
        ref={heroRef}
        onMouseDown={(e) => startDrag(e, heroRef)}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onMouseMove={(e) => drag(e, heroRef)}
      >
        <div className="hero-track">
          <div className="hero-slide">
            <div className="hero-text">
              <h1>Discover Millions of Stories, Ideas and Authors —</h1>
              <p>All in One Place, Just a Click Away.</p>
              <div className="btns">
                <button className="primary">Get The Deal</button>
                <button className="secondary">Know More</button>
              </div>
            </div>

            <img
              src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769100155/home-removebg-preview_zlrd1s.png"
              alt="hero"
            />
          </div>

          <div className="hero-slide">
            <div className="hero-text">
              <h1>Your Next Favorite Book Awaits 📚</h1>
              <p>Best sellers, classics and new releases.</p>
              <div className="btns">
                <button className="primary">Shop Now</button>
                <button className="secondary">Explore</button>
              </div>
            </div>

            <img
              src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769160847/a62d376b-233c-491c-b91c-0b6a3df3a37b-md_1_-removebg-preview_lprufu.png"
              alt="hero"
            />
          </div>
        </div>

        {/* ✅ ARROW STAYS FIXED */}
        <div className="hero-right-arrow" onClick={scrollHeroRight}>
          ❯
        </div>
      </div>

      {/* ================= BEST SELLER SLIDER ================= */}
      <div
        className="best-slider"
        ref={bestRef}
        onMouseDown={(e) => startDrag(e, bestRef)}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onMouseMove={(e) => drag(e, bestRef)}
      >
        <div className="best-track">
          <div className="best-card">
            <h3>Best Seller</h3>
            <img
              src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769093734/mermaid_o2cpbx.jpg"
              alt="book"
            />
            <p>Mermaid Moon</p>
            <button onClick={handleBuyNow}>Buy Now</button>
          </div>

          <div className="best-card">
            <h3>Best Seller</h3>
            <img
              src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769093851/harry_nj1fix.jpg"
              alt="book"
            />
            <p>Harry Potter</p>
            <button onClick={handleBuyNow}>Buy Now</button>
          </div>

          <div className="best-card">
            <h3>Best Seller</h3>
            <img
              src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781481409209/story-thieves-9781481409209_hr.jpg"
              alt="book"
            />
            <p>Story Thieves</p>
            <button onClick={handleBuyNow}>Buy Now</button>
          </div>

          <div className="best-card">
            <h3>Best Seller</h3>
            <img
              src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769097660/aladdin_swtdev.jpg"
              alt="book"
            />
            <p>Aladdin</p>
            <button onClick={handleBuyNow}>Buy Now</button>
          </div>
        </div>

        {/* 👉 BEST SELLER RIGHT ARROW (UNCHANGED STRUCTURE) */}
        <div className="best-right-arrow" onClick={scrollBestRight}>
          ❯
        </div>
      </div>
    </div>
  );
};

export default CarouselPage;
