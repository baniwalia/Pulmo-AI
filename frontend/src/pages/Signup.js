 import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";
import "../styles/home.css";

function Signup(){

const navigate = useNavigate();

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleSignup = async(e)=>{

e.preventDefault();

try{

await axios.post(
"http://localhost:1654/api/auth/signup",
{name,email,password}
);

alert("Signup successful");
navigate("/login");

}catch(err){

alert("Signup failed");

}

};

return(

<div className="auth-page">

{/* SIGNUP CARD */}

<div className="auth-card">

<h2>Create Account</h2>

<p className="auth-subtext">
Join PulmoAI and start intelligent lung analysis
</p>

<form onSubmit={handleSignup}>

<input 
type="text" 
placeholder="Full Name" 
onChange={(e)=>setName(e.target.value)}
required
/>

<input 
type="email" 
placeholder="Email Address" 
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input 
type="password" 
placeholder="Password" 
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button type="submit" className="neon-btn">
Sign Up
</button>

</form>

<p className="switch-text">
Already have an account?
<span onClick={()=>navigate("/login")}> Login</span>
</p>

</div>



{/* FOOTER */}

<footer className="footer">

<div>

<h3>Platform</h3>

<p onClick={() => navigate("/")} style={{cursor:"pointer"}}>Home</p>
<p onClick={() => navigate("/about")} style={{cursor:"pointer"}}>About</p>
<p onClick={() => navigate("/login")} style={{cursor:"pointer"}}>Login</p>

</div>

<div>

<h3>Research</h3>

<p>
PulmoAI uses multimodal AI for lung analysis.
</p>

</div>

<div>

<h3>Team</h3>

<p>Garv Gambhir</p>
<p>Shipra Saraswat</p>
<p>Bani Kaur Walia</p>
<p>Ishita Kapoor</p>

</div>

<div>

<h3>Institution</h3>

<p>Amity University</p>

</div>

</footer>

</div>

);

}

export default Signup;