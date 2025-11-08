import React, { useContext } from 'react'
import {Shopcontext } from '../Context/Shopcontext'
import { useParams } from 'react-router-dom';
import Breadcrams from '../Components/Breadcrams/Breadcrams';
import Productdisplay from '../Components/Productdisplay/Productdisplay';
import Discriptionbox from '../Components/Discription/Discriptionbox';
import Relatedproducts from '../Components/Relatedproducts/Relatedproducts';

const Product = () => {
  const { all_products } = useContext(Shopcontext);
  // support both ':productID' and ':productid' route param names
  const params = useParams();
  const productParam = params.productID ?? params.productid ?? params.id;
  const product = all_products.find((e) => e.id === Number(productParam));

  return (
    <div>
      <Breadcrams product={product} />
      <Productdisplay product={product}/>
      <Discriptionbox product={product}/>
      <Relatedproducts/>
    </div>
  )
}

export default Product
