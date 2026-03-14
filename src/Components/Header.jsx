import React from 'react';
import './Header.css';
import logo from "../assets/logo.svg";
import carttt from "../assets/icon-cart.svg";
import menu from "../assets/icon-menu.svg";
import avatar from "../assets/image-avatar.png";
import { useState } from 'react';
import Cart from '../Components/Cart.jsx';
import Sidebar from '../Components/Sidebar.jsx';



export default function Header(props) {

   const [cartt,setCartt]=useState([]);
   const [showcart,setShowcart]=useState(false);
   const [showsidebar,setshowsidebar]=useState(false);

  

 const addToCart = ()=>{
if(props.count === 0)return
const product = {
  name:"Fall Limited Edition Sneakers",
  price:125,
  quantity:props.quantitycart,
  image:{avatar}
}
setCartt([product])
setShowcart(!showcart)
  }

   const showToCart = ()=>{
     setshowsidebar(!showsidebar)
   }



    return (
        
            <div className = "contenre"> 

         
                   <div className="cartcount sidebar">
                      <img
                         src={menu}
                         className="iconcart iconmenu"
                         onClick={showToCart}
                       />

                     {showsidebar && (
                        <div className="cart-wrapper">
                         <Sidebar cart={cartt} />
                          </div>
                      )}
                    

                    </div>


                <div className='leftbar'>

          <img src={logo} alt="logo" />
            <li>
                <i>Collection</i>
                 <i>Men</i>
                  <i>Women</i>
                   <i>About</i>
                    <i>Contact</i>
            </li>
                </div>

                <div className="rightbar">


                   <div className="cartcount">
                       <img
                         src={carttt}
                        className="iconcart"
                         onClick={addToCart}
                         />

                           {showcart && (
                             <div className="cart-wrapper">
                             <Cart cart={cartt} />
                                </div>
                              )}
                    </div>


                     <img src={avatar} className='avatar'/>
                    
                </div>


            </div>
    );
}

