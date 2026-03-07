import { useEffect, useState } from "react";
import "./InstaGallery.css";
import Loader from "../loader/Loader.jsx";

function InstagramGallery() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="insta-section">
      <h2 className="insta-title">A Universe of Stories</h2>

      <div className="bookshelf-wrapper">
        <img
          src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769684189/787d6505-d39e-43cb-877a-972f254f5713_i3hpwn.png"
          alt="Books Collection"
          className="bookshelf-image"
        />
      </div>
    </section>
  );
}

export default InstagramGallery;
