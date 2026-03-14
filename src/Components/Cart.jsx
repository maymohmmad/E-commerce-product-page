
import './cart.css';
import product4 from "../assets/image-product-4-thumbnail.jpg";
export default function Cart({cart}){

  return(

    <div className="cart-box">

      <h3 className="h33">Cart</h3>

      {cart.length === 0 ? (

        <p>Your cart is empty.</p>

      ) : (

        cart.map((item,i)=>(
             
          <div className="cart-item" key={i}>

            <img src={product4}/>

            <div>

              <p>{item.name}</p>

              <p>
                ${item.price} x {item.quantity}
                <b className='finalprice'> ${item.price * item.quantity}</b>
              </p>

            </div>

          </div>
          
        ))

      )}

      {cart.length > 0 && <button className="checkout">Checkout</button>}

    </div>
  )
}