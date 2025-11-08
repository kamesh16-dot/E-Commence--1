import React, { useContext } from 'react'
import './Productdisplay.css'
import star_icon from '../Assets/star_icon.png'
import star_dull_icon from '../Assets/star_dull_icon.png'
import { Shopcontext } from '../../Context/Shopcontext'



const Productdisplay = (props) => {
  const { product } = props;
  const {addToCart} =  useContext(Shopcontext);
  if (!product) return null;
  return (
    <div className='productdisplay'>

    <div className="productdis-l">
   <div className="productdis-l-img-list">
    <img src={product.image} alt="" />
        <img src={product.image} alt="" />
        <img src={product.image} alt="" />
        <img src={product.image} alt="" />

     </div>
     <div className="productdis-l-img">
        <img className='productdis-main-img' src={product.image} alt="" />
     </div>

    </div>
    <div className="productdis-r">
       <h1>{product.name}</h1>
       <div className="productdis-r-star">
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <p>122</p>
       </div>
       <div className="productdis-r-prices">
       <div className="productdis-r-price-old">
        ${product.old_price}
       </div>
         <div className="productdis-r-price-new">
        ${product.new_price}
       </div>
       </div>
       <div className="productdis-r-description">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque laborum alias maxime quo nulla totam assumenda numquam, id necessitatibus nobis officiis fuga iure ipsum dicta adipisci deleniti est animi quaerat.
       </div>
         <div className="productdis-r-size">
            <h1>Select Size</h1>
            <div className="productdis-r-size-list">
                <div className="size-item">S</div>
                <div className="size-item">M</div>
                <div className="size-item">L</div>
                <div className="size-item">XL</div>
            </div>
         </div>
         <div className="productdis-r-quantity">
            <h1>Quantity</h1>
            <div className="productdis-r-quantity-list">
                <div className="quantity-item">1</div>
                <div className="quantity-item">2</div>
                <div className="quantity-item">3</div>
                <div className="quantity-item">4</div>
            </div>
         </div>
         <div className="productdis-r-addtocart">
            <button onClick={() => addToCart(product.id)}>Add To Cart</button>
         </div>
         <div className="productdis-r-buy">
            <button>Buy </button>
         </div>
         <div className="productdis-r-cat">
        Category: <span>{product.category}   <br />Lorem ipsum dolor sit amet consectetur adipisicing elit. </span>
        <br />
        <span>Tag: Latest, Trending, Modern</span>
         </div>
    </div>

    </div>
  )
}

export default Productdisplay
