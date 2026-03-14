import React from 'react';

import cart from "../assets/icon-cart.svg";
import './quantity.css';


export default function Quantity({count,setCount ,showCount,setShowCount}) {
        

   const show = () => {
   
            setShowCount(true);

   }

    return (
        
        <div className="countandbtn">
            {showCount&&
                    <span className='countprod'>
                    {count}
                    </span>}
                        
                        <div className="quantity">
                            <button className='pan' onClick={() => setCount( count - 1)}>-</button>
                            <p className='counter'>{count}</p>
                            <button className='incres' onClick={() => setCount( count + 1)}>+</button>
        
        
                        </div>
                          
                        
                            
                            <button className='btn-add' onClick={show} >
                                <img src ={cart}></img> 
                                   Add to cart</button>
                       
                       
                    </div>
        
                  
        );
}


