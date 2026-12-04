import "./App.css"

function App(){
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
    },
    {
      id: 4,
      name: "Tablet",
      price: 5000,
      category: "Electronics"
    },
    {
      id: 5,
      name: "Headphones",
      price: 1500,
      category: "Electronics"
    }
  ];
  function alertMsg(product){
    return alert(product.name)
  }
  return(
    <div className="products">
      <h1>Our Products</h1>
      <div className="product">
        {products.map((product)=>{
          return (
          <div className="product-card" key={product.id}>
          <h2>{product.name}</h2>
          <p>Price:₹{product.price}</p>
          <p>Category: {product.category}</p>
          <button onClick={()=>alertMsg(product)}>Add to Cart</button>
          </div>

          );
        })}
      </div>
    </div>
  );

}

export default App;