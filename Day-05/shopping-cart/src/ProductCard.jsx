
function ProductCard(props){

  return(
    <div>
      <h2>{props.name}</h2>
      <p>Price:${props.price}</p>
      <p>Category:{props.category}</p>
      <button onClick={props.onAddToCart}>Add to Cart</button>

    </div>
  )
}

export default ProductCard;