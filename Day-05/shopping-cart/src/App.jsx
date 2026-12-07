
import ProductCard from "./ProductCard";
import { useState } from "react";

function App(){
  const [cart,setCart] = useState([]);
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      category: "Electronics"
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      category: "Electronics"
    },
    {
      id: 3,
      name: "Mic",
      price: 2000,
      category: "Electronics"
    }
  ]
  function handleAddToCart(product){
    const existingProduct = cart.find((item)=>item.id === product.id
    );
    if(existingProduct){
      const updatedCart = cart.map((item) =>{
        if(item.id===product.id){
          return{
            ...item,
            quantity:item.quantity+1
          };
        }
        return item;
      });
      setCart(updatedCart);
    } else{
      setCart([
        ...cart,
        {
          ...product,
          quantity:1
        }
      ]);
    }
  };

  function handleRemoveFromCart(productID){
    const updateCart = cart.filter((item)=> item.id !== productID
    );
    setCart(updateCart);
  }

  function handleIncreaseQuantity(productID){
    const updateCart = cart.map((item)=>{
      if (item.id===productID){
        return{
          ...item,
          quantity:item.quantity+1
        };
      }
      return item;
    });

    setCart(updateCart);
  }

  function handleDecreaseQuantity(productID){
    const updateCart = cart.map((item)=>{
      if (item.id===productID){
        return{
          ...item,
          quantity:item.quantity-1
        };
      }
      return item;
    })
    .filter((item=> item.quantity>0));
    setCart(updateCart);
  }

  const totalPrice = cart.reduce((total,item)=>total + item.price * item.quantity,0);
  return(
    <div>
      <h1>Shopping Cart</h1>
      <h2>Products</h2>
      <div className="product-container">
        {products.map((product)=>(
          <ProductCard 
          key ={product.id}
            name={product.name} 
            price={product.price} 
            category={product.category}
            onAddToCart={()=>handleAddToCart(product)}
            />

          ))}
      </div>
        <h2>My Cart</h2>
        <h2>Cart Items:{cart.length}</h2>
        {cart.length === 0?(
          <p>Your Cart is Empty</p>
        ):(
          <div>
            {cart.map((item)=>(
              <div key = {item.id}>
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <button onClick={()=>handleDecreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={()=>handleIncreaseQuantity(item.id)}>+</button>
                <p>
                  Subtotal: ${item.price * item.quantity}
                </p>
                <button onClick={()=>handleRemoveFromCart(item.id)}>
                  Remove Product
                </button>
                <hr />
              </div>
            ))}
          </div>
        )}

        <h3>Total Price: ${totalPrice}</h3>
    </div>
    


  )
}

export default App;