import "./App.css";
function App(){
  const isLoggedIn = true;
  const isAdmin=true;
  const isCartEmpty = false;
  const hasDiscount = true;
  return(
    <div className="container">
      <h1 className="main-title">React Conditional Rendering</h1>
      <div className="card">
        {isLoggedIn ? (
        <>
          <h1>Welcome! Back, User</h1>
          <button className="logout-btn">Logout</button>
        </>
        ) : (
        <>
          <h1>Please Login First</h1>
          <button className="login-btn">Login</button>
        </>
        )}
      </div>
        {isAdmin && (
          
          <div className="card admin-card">
            <h2>Admin Dashboard</h2>
            <p>Welcome to Admin Panel</p>
          </div>
        )}
      <div className="card">
        {isCartEmpty ? (
          <h1>Your Cart is Empty</h1>
        ) : (
          <h1>Your Cart has Products</h1>
        )}
      </div>
        {hasDiscount && (
          <div className="discount">
            <h2>Congratulations!</h2>
            <p>You got 20% Discount</p>
          </div>
        )}
    </div>
  )
}

export default App;