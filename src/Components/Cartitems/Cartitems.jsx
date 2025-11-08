import React, { useContext, useMemo, useState } from "react";
import "./Cartitems.css";
import { Shopcontext } from "../../Context/Shopcontext";
import remove_icon from "../Assets/cart_cross_icon.png";

const Cartitems = () => {
  const { all_products, cartItems, removeFromCart, addToCart } =
    useContext(Shopcontext);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [shipping, setShipping] = useState(40); // flat shipping fee

  const { subtotal, tax, total } = useMemo(() => {
    let subtotal = 0;
    Object.keys(cartItems).forEach((id) => {
      const product = all_products.find((p) => p.id === parseInt(id));
      if (product) subtotal += product.new_price * cartItems[id];
    });
    const tax = subtotal * 0.08;
    const total = subtotal + tax + shipping - discount;
    return { subtotal, tax, total };
  }, [cartItems, all_products, discount, shipping]);

  const applyPromo = () => {
    const code = promoCode.trim().toLowerCase();
    if (code === "save10") {
      setDiscount(subtotal * 0.1);
      alert("🎉 Promo code applied! You saved 10%");
    } else if (code === "freeship") {
      setShipping(0);
      alert("🚚 Free Shipping applied!");
    } else {
      alert("❌ Invalid Promo Code");
    }
  };

  const increaseQty = (id) => addToCart(id);
  const decreaseQty = (id) => {
    if (cartItems[id] > 1) addToCart(id, -1);
    else removeFromCart(id);
  };

  if (Object.keys(cartItems).length === 0)
    return (
      <div className="cart-empty">

        <h2>Your cart is empty</h2>
        <p>Looks like you haven’t added anything yet.</p>
        <button className="continue-shopping">Start Shopping</button>
      </div>
    );

  return (
    <div className="cart-container">
      {/* 🛍 Cart Items */}
      <div className="cart-items-section">
        <h2 className="section-title">Shopping Cart</h2>
        {Object.keys(cartItems).map((itemId) => {
          const product = all_products.find((p) => p.id === parseInt(itemId));
          if (!product) return null;

          return (
            <div key={itemId} className="cart-item">
              <img src={product.image} alt={product.name} className="cart-img" />

              <div className="cart-info">
                <h3>{product.name}</h3>
                <p className="cart-price">${product.new_price.toFixed(2)}</p>

                <div className="cart-controls">
                  <button onClick={() => decreaseQty(itemId)}>-</button>
                  <span>{cartItems[itemId]}</span>
                  <button onClick={() => increaseQty(itemId)}>+</button>
                </div>

                <p className="item-subtotal">
                  Subtotal: ${(product.new_price * cartItems[itemId]).toFixed(2)}
                </p>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(itemId)}
              >
                <img src={remove_icon} alt="Remove" />
              </button>
            </div>
          );
        })}
      </div>

      {/* 💳 Order Summary */}
      <div className="cart-summary-section">
        <h2>Order Summary</h2>

        <div className="summary-line">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-line">
          <span>Shipping:</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div className="summary-line">
          <span>Tax (8%):</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className="summary-line discount">
            <span>Discount:</span>
            <span>- ${discount.toFixed(2)}</span>
          </div>
        )}
        <hr />
        <div className="summary-line total">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="promo-section">
          <input
            type="text"
            placeholder="Enter Promo Code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
          />
          <button onClick={applyPromo}>Apply</button>
        </div>

        <button className="checkout-btn">Proceed to Checkout</button>
        <button className="continue-btn">Continue Shopping</button>
      </div>
    </div>
  );
};

export default Cartitems;
