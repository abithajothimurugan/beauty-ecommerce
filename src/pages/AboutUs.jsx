 import React from "react";
 import heroImg from "../assets/about1.webp"; // add your hero image
 import missionImg from "../assets/about2.webp"; // add mission image
 import visionImg from "../assets/about.webp"; // add vision image
 import vdo from "../assets/vdoabout.mp4"

 const AboutUs = () => {
     return (
         <div className="about-page modern-about">

             {/* Hero Section */}
             <div className="about-hero modern-hero">
                 <img src={heroImg} alt="Benevra Beauty" className="hero-img" />
                 <div className="hero-text">
                     <h1>About Benevra</h1>
                     <p>Your destination for premium beauty, skincare, and cosmetics products.</p>
                 </div>
             </div>

             {/* Mission Section */}
             <section className="about-section modern-section">
                 <div className="section-content">
                     <div className="section-text">
                         <h2>Our Mission</h2>
                         <p>
                             At Benevra, we are committed to enhancing your natural beauty with
                             high-quality, cruelty-free products. We aim to inspire confidence
                             and radiance in every customer.
                         </p>
                     </div>
                     <div className="section-img">
                         <img src={missionImg} alt="Our Mission" />
                     </div>
                 </div>
             </section>

             {/* Vision Section */}
             <section className="about-section modern-section reverse">
                 <div className="section-content">
                     <div className="section-img">
                         <img src={visionImg} alt="Our Vision" />
                     </div>
                     <div className="section-text">
                         <h2>Our Vision</h2>
                         <p>
                             To be the most trusted and innovative beauty brand, delivering
                             exceptional products that make every user feel empowered and glowing.
                         </p>
                     </div>
                 </div>
             </section>

             {/* Why Choose Us */}
             <section className="about-section modern-section why-choose">
                 <h2>Why Choose Us?</h2>
                 <div className="choose-grid">
                     <div className="choose-item">Premium, high-quality products</div>
                     <div className="choose-item">Ethically sourced and cruelty-free</div>
                     <div className="choose-item">Expertly curated for skincare and beauty</div>
                     <div className="choose-item">Customer satisfaction guaranteed</div>
                 </div>
             </section>

             {/* Promo Video Section */}
            
             <section className="promo-video-section">
                 <h2>Experience Benevra</h2>

                 <video
                     className="promo-video"
                     autoPlay
                     muted
                     loop
                     playsInline
                 >
                     <source src={vdo} type="video/mp4" />
                     Your browser does not support the video tag.
                 </video>
             </section>


         </div>
     );
 };

 export default AboutUs;
 
