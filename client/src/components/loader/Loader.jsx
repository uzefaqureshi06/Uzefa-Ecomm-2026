import "./Loader.css";

function Loader() {
  return (
    <div className="loader-wrapper">
      <div className="book-loader">
        <div className="book"></div>
        <div className="pages"></div>
      </div>

      <p className="loader-text">Loading Knowledge...</p>
    </div>
  );
}

export default Loader;
