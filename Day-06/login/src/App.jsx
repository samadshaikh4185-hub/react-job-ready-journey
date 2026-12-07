import { useState } from "react";
function App(){
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [error,setError]=useState("");

  function handleSubmit(event){
    event.preventDefault();
    if(email===""){
      setError("Please enter Email");
      return;
    }else if(pass===""){
      setError("Please enter password");
      return;
    }else{
      setError("")
      alert(`Welcome Back!, ${email}`);
    }
    console.log("Email",email);
    console.log("Password",pass);
    
  }

  return(
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" value={email}
        onChange={(event)=>setEmail(event.target.value)} />
        <input type="password" value={pass}
        onChange={(event)=>setPass(event.target.value)}/>
        {error && <p>{error}</p>}
        <button type="submit">Login</button>

      </form>
    </div>
  )
}

export default App;