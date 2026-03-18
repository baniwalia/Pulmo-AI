import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";
import "../styles/home.css";

function Login(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin = async(e)=>{

e.preventDefault();

try{

await axios.post(
"http://localhost:1654/api/auth/login",
{email,password}
);

alert("Login successful");
navigate("/dashboard");

}catch(err){

alert("Login failed");

}

};

return(

<div className="auth-page">

{/* LOGIN CARD */}
<br></br>
<div className="auth-card">
 
<h2>Welcome Back</h2>

<p className="auth-subtext">
Login to access PulmoAI platform
</p>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit" className="neon-btn">
Login
</button>

</form>

<p className="switch-text">
Don't have an account? 
<span onClick={()=>navigate("/signup")}> Sign Up</span>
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

export default Login;