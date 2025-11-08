import React, { useContext } from 'react';
import '../Pages/css/Shopcat.css';
import { Shopcontext } from '../Context/Shopcontext';
import dropdown from '../Components/Assets/dropdown_icon.png';
import Item from '../Components/items/Item';

const Shopcat = (props) => {
  const context = useContext(Shopcontext);
  const all_product = context?.all_products || [];
  // normalize prop categories like 'mens' -> 'men', 'womens' -> 'women'
  const normalizeCat = (c) => {
    if (!c) return '';
    return c.replace(/s$/i, '');
  };
  const filterCat = normalizeCat(props.cat);

  return (
    <div className='shopcat'>
  {props.banner && <img   className='shop-cat-banner' src={props.banner} alt={`${props.cat} banner`} />}
      <div className="shop-cat-shot">
        <p>
          Showing 1-12 <span>Out of {all_product.length} Products</span>
        </p>
        <div className="shop-cat-shot-2">
          Sort By <img src={dropdown} alt="" />
        </div>
      </div>
      <div className="shop-cat-shot-3">
        {all_product
          .filter((item) => item.category === filterCat || item.category === props.cat)
          .map((item, i) => (
            <Item
              key={item.id || i}
              id={item.id}
              image={item.image}
              name={item.name}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
      </div>
      <div className="shop-cat-shot-btn ">
        Explore More
      </div>
    </div>
  );
};

export default Shopcat;
