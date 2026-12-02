import './App.css'

function LearningGoals(){
  return(
    <div>
      <h1>My Learning Goals</h1>
      <ul>
        <li>Learn React</li>
        <li>Build Real World Projects</li>
        <li>Become Internship Ready</li>
      </ul>
    </div>
  )
}

function ProductCard(props){
  const name = props.name
  const price = props.price
  function handleClick(){
    alert(`${name} Product Added`)
  }

  return(
    <div>
      <h2>{name}</h2>
      <p>{price}</p>
      <button onClick={handleClick}>Add to Cart</button>
    </div>
  )
}


function App(){
  const courseName = "React Development"
  return(
    <div>
      <h1>Welcome to My React Journey</h1>
      <p>I am learning React to become a Software Developer.</p>
      <h2>Currently Learning:{courseName}</h2>
      <LearningGoals />
      <div className="product-container">
        <div className="product_card">
          <ProductCard name ="Laptop" price={50000}/>
        </div>
        <div className="product_card">
          <ProductCard  name ="Headphones" price={2000}/>
        </div>
        <div className="product_card">
          <ProductCard  name ="Keyboard" price={1500} />
        </div>
      </div>
    </div>
  )
}

export default App