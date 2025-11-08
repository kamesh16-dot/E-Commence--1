import React from 'react';
import './Breadcrams.css';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrams = (props) => {
  const { product } = props;

  return (
    <div className='breadcrams'>
      HOME <img src={arrow_icon} alt="" /> Shop <img src={arrow_icon} alt="" /> {product?.category} <img src={arrow_icon} alt="" /> {product?.name}

    </div>
  );
};

export default Breadcrams;
