 import "../styles/home.css";
import { useNavigate } from "react-router-dom";

// IMPORT IMAGE
import heroImg from "../assets/hero-ai.png";

function Home() {

const navigate = useNavigate();

return (

<div className="home">

{/* HERO SECTION */}

<section className="hero">

<div className="hero-left">

<h1>AI Powered Lung Analysis Platform</h1>

<p>
PulmoAI combines radiology imaging and genomic data using multimodal artificial
intelligence to assess post-COVID lung severity with high accuracy and
explainable insights.
</p>

<div className="hero-buttons">

<button 
className="neon-btn"
onClick={() => navigate("/login")}
>
Start Analysis
</button>

<button 
className="outline-btn"
onClick={() => navigate("/about")}
>
Learn More
</button>

</div>

</div>

<div className="hero-right">

<img src={heroImg} alt="AI Lung Analysis" className="hero-image"/>

</div>

</section>



{/* PLATFORM OVERVIEW */}

<section className="overview">

<h2>Next Generation Pulmonary Intelligence</h2>

<p className="section-text">
PulmoAI integrates chest X-ray imaging with genomic biomarkers to provide
comprehensive respiratory analysis for post-COVID complications.
</p>

<div className="feature-cards">

<div className="glass-card">
<h3>Radiology Analysis</h3>
<p>Upload chest X-rays and detect lung abnormalities using deep learning.</p>
</div>

<div className="glass-card">
<h3>Genomic Intelligence</h3>
<p>Analyze GWAS genetic variants.</p>
</div>

<div className="glass-card">
<h3>Explainable AI</h3>
<p>Visual insights using Grad-CAM and SHAP.</p>
</div>

</div>

</section>



{/* HOW IT WORKS */}

<section className="workflow">

<h2>How PulmoAI Works</h2>

<div className="steps">

<div className="step"><h3>1</h3><p>Upload Chest X-ray</p></div>
<div className="step"><h3>2</h3><p>Enter Genomic Data</p></div>
<div className="step"><h3>3</h3><p>AI Multimodal Analysis</p></div>
<div className="step"><h3>4</h3><p>Get Report</p></div>

</div>

</section>



{/* FEATURE GRID */}

<section className="feature-grid">

<h2>Powerful AI Features</h2>

<div className="grid">

<div className="grid-card"><h3>Multimodal Learning</h3></div>
<div className="grid-card"><h3>Medical Imaging AI</h3></div>
<div className="grid-card"><h3>Genomic Integration</h3></div>
<div className="grid-card"><h3>Severity Classification</h3></div>
<div className="grid-card"><h3>Clinical Support</h3></div>
<div className="grid-card"><h3>Research Models</h3></div>

</div>

</section>



{/* RESEARCH */}

<section className="research">

<h2>Research Driven Medical Intelligence</h2>

<div className="severity">

<span>Normal</span>
<span>Mild</span>
<span>Moderate</span>
<span>Severe</span>

</div>

</section>



{/* CTA */}

<section className="cta">

<h2>Start AI Powered Lung Analysis Today</h2>

<button 
className="neon-btn"
onClick={() => navigate("/login")}
>
Login
</button>

<button 
className="outline-btn"
onClick={() => navigate("/signup")}
>
Create Account
</button>

</section>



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

export default Home;