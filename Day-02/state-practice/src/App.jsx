

import { useState } from "react";
import "./App.css";


function App(){
  const[quantity,setQuantity]=useState(1);
  const [isRemoved,setIsRemoved]= useState(false);

  const price = 2000;
  const totalPrice = price * quantity;

  function increaseQuantity(){
    setQuantity(quantity+1);
  }
  function decreaseQuantity(){
    if (quantity>1){
      setQuantity(quantity-1);
    } 
  }
  function handleRemove(){
    setIsRemoved(true);

  }

  return(
    <div className="container">
      <h1>Shopping Cart</h1>
      {isRemoved ? (
        <h2>Item removed from cart</h2>
      ) : (

        <div className="product-card">
        <h2>Wireless Headphones</h2>
        <p className="price">Price:{price}</p>
        <div className="quantity-container">
          <button onClick={decreaseQuantity}>-</button>
          <span>{quantity}</span>
          <button onClick={increaseQuantity}>+</button>
        </div>
        <h3>Total price:{totalPrice}</h3>
        <button onClick={handleRemove}>Remove Item</button>
      </div>
      )}
      
    </div>
  );
}

export default App;