import React, { useContext, useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../Components/Assets/logo.png";
import cart_icon from "../../Components/Assets/cart_icon.png";
import { Link } from "react-router-dom";
import { Shopcontext } from "../../Context/Shopcontext";

const Navbar = () => {
  const [menu, setmenu] = useState("shop");
  const { cartItems } = useContext(Shopcontext);
  const [cartCount, setCartCount] = useState(0);

  // 🧮 Calculate total items in cart
  useEffect(() => {
    let total = 0;
    Object.values(cartItems).forEach((qty) => {
      total += qty;
    });
    setCartCount(total);
  }, [cartItems]);

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Logo" className="logo" />
        <p>SHOPIFY</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setmenu("shop")}>
          <Link to="/" style={{ textDecoration: "none" }}>
            Shop
          </Link>
          {menu === "shop" ? <hr /> : null}
        </li>
        <li onClick={() => setmenu("men")}>
          <Link to="/mens" style={{ textDecoration: "none" }}>
            Men
          </Link>
          {menu === "men" ? <hr /> : null}
        </li>
        <li onClick={() => setmenu("women")}>
          <Link to="/womens" style={{ textDecoration: "none" }}>
            Women
          </Link>
          {menu === "women" ? <hr /> : null}
        </li>
        <li onClick={() => setmenu("kids")}>
          <Link to="/kids" style={{ textDecoration: "none" }}>
            Kids
          </Link>
          {menu === "kids" ? <hr /> : null}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/cart" className="cart-link">
          <img src={cart_icon} alt="Cart" className="cart-icon" />
          {cartCount > 0 && <div className="nav-cart-count">{cartCount}</div>}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
