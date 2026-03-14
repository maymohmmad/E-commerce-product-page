

import './Lightbox.css'
import closee from "../assets/icon-close.svg";
import previous from "../assets/icon-previous.svg";
import next from "../assets/icon-next.svg";



export default function Lightbox({images,active,setActive,close}) {
    return(
        <div className='lightbox'>

            <button className='close' onClick={close}>  <img
                src ={closee}  /></button>

             <button className='prev' onClick={()=>setActive(active === 0? images.length-1 : active-1)}>
                 <img
                src ={previous} 
                />
                </button>

                <img
                src ={images[active]} 
                className='lightbox-image'
                />

                 <button className='next' 
                 onClick={()=>setActive(active +1)%images.length}>
                  <img
                src ={next} 
                />
                </button>

                <div className="thumbs">
             {images.map((img,i)=>(
             <img
              key={i}
              src={img}
              onClick={()=>setActive(i)}
              className={active===i ? "active":""}
              />
              ))}

            </div>

        </div>
    )
}