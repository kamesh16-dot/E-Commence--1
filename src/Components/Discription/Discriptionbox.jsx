import React from 'react'
import './Discriptionbox.css'

const Discriptionbox = (props) => {
  const { product } = props;
  return (
    <div className='discriptionbox'>
      <div className="discriptionbox-navi">
        Discription :
        <div className="discriptionbox-navi-box">{product.name}</div>
        <div className="discriptionbox-navi-box-fade"> Reviews  (145) </div>

      </div>
      <div className="discriptionbox-text">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, neque commodi? Sunt ea amet placeat illum ipsa exercitationem nisi eveniet, magnam itaque odit provident minus laborum quisquam quibusdam, eius inventore et recusandae ullam accusamus? Enim fugit quae animi necessitatibus error adipisci ullam est corporis libero eius laborum, velit corrupti deserunt dolore nobis, quibusdam optio voluptate cum delectus magnam nisi nemo sunt aliquam. Ut, perferendis!</p>
        </div>
      </div>
  )
}

export default Discriptionbox
