 import "../styles/about.css";
import "../styles/home.css";
import { useNavigate } from "react-router-dom";

// IMPORT IMAGES
import baniImg from "../assets/bani.jpg";
import ishitaImg from "../assets/ishita.jpg";

function About() {

const navigate = useNavigate();

return (

<div className="about-page">

{/* HERO */}

<section className="about-hero">

<div className="hero-left">

<h1>About PulmoAI</h1>

<p className="tagline">
AI-powered multimodal intelligence for advanced pulmonary analysis
</p>

<p className="hero-desc">
PulmoAI is an advanced AI-powered platform designed to analyze post-COVID lung health by combining 
chest X-ray imaging and genomic data. It uses a multimodal deep learning framework to provide accurate
 and clinically meaningful severity classification. Unlike traditional methods, PulmoAI integrates both 
 structural and genetic insights for a more comprehensive diagnosis. The system classifies lung conditions
  into Normal, Mild, Moderate, and Severe categories. It also incorporates explainable AI techniques like 
  Grad-CAM and SHAP, allowing doctors to understand the reasoning behind predictions. By bridging radiology
   and genomics, PulmoAI helps clinicians make more informed, data-driven decisions. It is a step toward 
   personalized and intelligent healthcare solutions.
</p>

</div>

<div className="hero-right">
<div className="hero-img">AI Illustration</div>
</div>

</section>



{/* MISSION */}

<section className="about-section center">

<h2>Our Mission</h2>

<p>
We aim to bridge medical imaging and genomic science using AI to improve
respiratory diagnostics and support clinicians worldwide.
</p>

</section>



{/* WHY */}

<section className="about-section">

<h2>Why PulmoAI</h2>

<div className="about-grid">

<div className="about-card">
<h3>Multimodal Analysis</h3>
<p>Combines X-rays with genomic data.</p>
</div>

<div className="about-card">
<h3>Explainable AI</h3>
<p>Grad-CAM & SHAP visualizations.</p>
</div>

<div className="about-card">
<h3>Severity Grading</h3>
<p>Normal → Severe classification.</p>
</div>

<div className="about-card">
<h3>Research Driven</h3>
<p>Built on advanced AI research.</p>
</div>

</div>

</section>



{/* TEAM */}

<section className="about-section">

<h2>Research Team</h2>

<div className="team-grid">

<div className="team-card">
<h3>Garv Gambhir</h3>
<p>AI Developer</p>
</div>

<div className="team-card">
<h3>Shipra Saraswat</h3>
<p>ML Researcher</p>
</div>

<div className="team-card">
<img src={baniImg} alt="Bani" className="team-img"/>
<h3>Bani Kaur Walia</h3>
<p>Developer</p>
</div>

<div className="team-card">
<img src={ishitaImg} alt="Ishita" className="team-img"/>
<h3>Ishita Kapoor</h3>
<p>Data Scientist</p>
</div>

</div>

</section>



{/* FOOTER (SAME AS HOME + CLICKABLE) */}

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

export default About;