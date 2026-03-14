
import './App.css'
import Header from './Components/Header.jsx';
import Quantity from './Components/Quantity.jsx';
import ProductGallery from './Components/ProductGallery.jsx';
import Info from './Components/Info.jsx';
import { useState } from 'react';

function App() {
  const [count,setCount]=useState(0)
   const [showCount,setShowCount]=useState(false);


  return (
    <dev className ="cont">  

      <Header quantitycart={count}/>
      <div className='container'>
      <ProductGallery/>;

        <div className='contain'>

           <Info/>
           <Quantity 
           count={count} 
           setCount={setCount}
           showCount={showCount}
           setShowCount={setShowCount}

           />

        </div>
    
    </div>
    
    
    
    </dev>
  )
}

export default App
/* 
<div className='container'>
      <ProductGallery/>;

        <div className='contain'>

           <Info/>
           <Quantity 
           count={count} 
           setCount={setCount}
           showCount={showCount}
           setShowCount={setShowCount}

           />

        </div>
    
    </div>

      */