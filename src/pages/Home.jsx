import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to ShopZone</h1>
      <p>Discover the best products at unbeatable prices.</p>
      <Link to="/shop" className="btn-primary">
        Browse Inventory
      </Link>
    </div>
  );
};

export default Home;
