
import React from 'react';
import './ProductGallery.css'
import { useState } from 'react';

import product1  from "../assets/image-product-1.jpg";
import product2 from "../assets/image-product-2-thumbnail.jpg";
import product3 from "../assets/image-product-3-thumbnail.jpg";
import product4 from "../assets/image-product-4-thumbnail.jpg";



export default function ProductGallery()  {

    const images =[
       product1,product2,product3,product4
    ]

const [active,setActive]=useState(0);
const [open,setOpen]=useState(false)

    return (
        <div className='containerGallery'>
  

           <div className="mainImage">
            <img
             src={images[active]} 
             className="mainImage"
            onClick={()=>setOpen(true)}

             
            
            />
           </div>

          <div className="thumbnails">
             {images.map((img,index)=>(
             <img
              key={index}
              src={img}
              onClick={()=>setActive(index)}
              className={active===index ? "active":""}
              />
              ))}

            </div>

            {open &&(
                <Lightbox
                images={images}
                active={active}
                setActive={setActive}
                close ={()=>setOpen(false)}

                />
            )}




            
        </div>
    );
}

