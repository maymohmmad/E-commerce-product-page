import './Sidebar.css';
import close from "../assets/icon-close.svg";
import { useState } from 'react';


export default function Sidebar() {

     const [opencart,setopencart]=useState(false);
  

   const openToCart = ()=>{
     setopencart(opencart)
   }
  return (
   

     
        <div className='contenner'>
                     <li>

                        <i> <img src={close} alt="logo" onClick={openToCart} /></i>
                         <i>Collection</i>
                          <i>Men</i>
                           <i>Women</i>
                            <i>About</i>
                             <i>Contact</i>

                     </li>
        </div>
     
   
  );
}