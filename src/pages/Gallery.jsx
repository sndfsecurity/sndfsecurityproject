import React, { useState } from "react";
import "./Gallery.css";
import { Helmet } from "react-helmet-async";

/* your existing imports same */
import inv1 from "../assets/images/guard1.webp";
import inv2 from "../assets/images/guard2.webp";
import inv3 from "../assets/images/guard3.webp";
import inv4 from "../assets/images/guard4.webp";
import inv5 from "../assets/images/guard5.webp";
import inv6 from "../assets/images/guard6.webp";
import inv7 from "../assets/images/guard7.webp";
import inv8 from "../assets/images/guard8.webp";
import inv9 from "../assets/images/guard9.webp";
import inv10 from "../assets/images/guard10.webp";

import sur11 from "../assets/images/owl1.webp";
import sur12 from "../assets/images/owl2.webp";
import sur13 from "../assets/images/owl3.webp";
import sur14 from "../assets/images/owl4.webp";
import sur15 from "../assets/images/owl5.webp";
import sur16 from "../assets/images/owl6.webp";
import sur17 from "../assets/images/owl7.webp";
import sur18 from "../assets/images/owl8.webp";
import sur19 from "../assets/images/owl9.webp";
import sur20 from "../assets/images/owl10.webp";

import cyber21 from "../assets/images/spy1.webp";
import cyber22 from "../assets/images/spy2.webp";
import cyber23 from "../assets/images/spy3.webp";
import cyber24 from "../assets/images/spy4.webp";
import cyber25 from "../assets/images/spy5.webp";
import cyber26 from "../assets/images/spy6.webp";
import cyber27 from "../assets/images/spy7.webp";
import cyber28 from "../assets/images/spy8.webp";
import cyber29 from "../assets/images/spy9.webp";
import cyber30 from "../assets/images/spy10.webp";

import cor31 from "../assets/images/dicc1.webp";
import cor32 from "../assets/images/dicc2.webp";
import cor33 from "../assets/images/dicc3.webp";
import cor34 from "../assets/images/dicc4.webp";
import cor35 from "../assets/images/dicc5.webp";
import cor36 from "../assets/images/dicc6.webp";
import cor37 from "../assets/images/dicc7.webp";
import cor38 from "../assets/images/dicc8.webp";
import cor39 from "../assets/images/dicc9.webp";
import cor40 from "../assets/images/dicc10.webp";


import event1 from "../assets/images/events/event1.webp";
import event2 from "../assets/images/events/event2.webp";
import event3 from "../assets/images/events/event3.webp";
import event4 from "../assets/images/events/event4.webp";
import event5 from "../assets/images/events/event5.webp";
import event6 from "../assets/images/events/event6.webp";
import event7 from "../assets/images/events/event7.webp";
import event8 from "../assets/images/events/event8.webp";
import event9 from "../assets/images/events/event9.webp";
import event10 from "../assets/images/events/event10.webp";
import event11 from "../assets/images/events/event11.webp";
import event12 from "../assets/images/events/event12.webp";
import event13 from "../assets/images/events/event13.webp";
import event14 from "../assets/images/events/event14.webp";
import event15 from "../assets/images/events/event15.webp";
import event16 from "../assets/images/events/event16.webp";
import event17 from "../assets/images/events/event17.webp";
import event18 from "../assets/images/events/event18.webp";
import event19 from "../assets/images/events/event19.webp";
import event20 from "../assets/images/events/event20.webp";
import event21 from "../assets/images/events/event21.webp";
import event22 from "../assets/images/events/event22.webp";
import event23 from "../assets/images/events/event23.webp";
import event24 from "../assets/images/events/event24.webp";
import event25 from "../assets/images/events/event25.webp";
import event26 from "../assets/images/events/event26.webp";
import event27 from "../assets/images/events/event27.webp";
import event28 from "../assets/images/events/event28.webp";
import event29 from "../assets/images/events/event29.webp";
import event30 from "../assets/images/events/event30.webp";
import event31 from "../assets/images/events/event31.webp";
import event32 from "../assets/images/events/event32.webp";
import event33 from "../assets/images/events/event33.webp";




const departments=["All","EVENTS","SNDF GUARD","OWL","SPY","DIC"];

const allImages=[
{id:1,src:inv1,category:"SNDF GUARD"},
{id:2,src:inv2,category:"SNDF GUARD"},
{id:3,src:inv3,category:"SNDF GUARD"},
{id:4,src:inv4,category:"SNDF GUARD"},
{id:5,src:inv5,category:"SNDF GUARD"},
{id:6,src:inv6,category:"SNDF GUARD"},
{id:7,src:inv7,category:"SNDF GUARD"},
{id:8,src:inv8,category:"SNDF GUARD"},
{id:9,src:inv9,category:"SNDF GUARD"},
{id:10,src:inv10,category:"SNDF GUARD"},

{id:11,src:sur11,category:"OWL"},
{id:12,src:sur12,category:"OWL"},
{id:13,src:sur13,category:"OWL"},
{id:14,src:sur14,category:"OWL"},
{id:15,src:sur15,category:"OWL"},
{id:16,src:sur16,category:"OWL"},
{id:17,src:sur17,category:"OWL"},
{id:18,src:sur18,category:"OWL"},
{id:19,src:sur19,category:"OWL"},
{id:20,src:sur20,category:"OWL"},

{id:21,src:cyber21,category:"SPY"},
{id:22,src:cyber22,category:"SPY"},
{id:23,src:cyber23,category:"SPY"},
{id:24,src:cyber24,category:"SPY"},
{id:25,src:cyber25,category:"SPY"},
{id:26,src:cyber26,category:"SPY"},
{id:27,src:cyber27,category:"SPY"},
{id:28,src:cyber28,category:"SPY"},
{id:29,src:cyber29,category:"SPY"},
{id:30,src:cyber30,category:"SPY"},

{id:31,src:cor31,category:"DIC"},
{id:32,src:cor32,category:"DIC"},
{id:33,src:cor33,category:"DIC"},
{id:34,src:cor34,category:"DIC"},
{id:35,src:cor35,category:"DIC"},
{id:36,src:cor36,category:"DIC"},
{id:37,src:cor37,category:"DIC"},
{id:38,src:cor38,category:"DIC"},
{id:39,src:cor39,category:"DIC"},
{id:40,src:cor40,category:"DIC"},

{id: 41, src: event1, category: "EVENTS" },
{id: 42, src: event2, category: "EVENTS" },
{id: 43, src: event3, category: "EVENTS" },
{id: 44, src: event4, category: "EVENTS" },
{id: 45, src: event5, category: "EVENTS" },
{id: 46, src: event6, category: "EVENTS" },
{id: 47, src: event7, category: "EVENTS" },
{id: 48, src: event8, category: "EVENTS" },
{id: 49, src: event9, category: "EVENTS" },
{id: 50, src: event10, category: "EVENTS" },
{id: 51, src: event11, category: "EVENTS" },
{id: 52, src: event12, category: "EVENTS" },
{id: 53, src: event13, category: "EVENTS" },
{id: 54, src: event14, category: "EVENTS" },
{id: 55, src: event15, category: "EVENTS" },
{id: 56, src: event16, category: "EVENTS" },
{id: 57, src: event17, category: "EVENTS" },
{id: 58, src: event18, category: "EVENTS" },
{id: 59, src: event19, category: "EVENTS" },
{id: 60, src: event20, category: "EVENTS" },
{id: 61, src: event21, category: "EVENTS" },
{id: 62, src: event22, category: "EVENTS" },
{id: 63, src: event23, category: "EVENTS" },
{id: 64, src: event24, category: "EVENTS" },
{id: 65, src: event25, category: "EVENTS" },
{id: 66, src: event26, category: "EVENTS" },
{id: 67, src: event27, category: "EVENTS" },
{id: 68, src: event28, category: "EVENTS" },
{id: 69, src: event29, category: "EVENTS" },
{id: 70, src: event30, category: "EVENTS" },
{id: 71, src: event31, category: "EVENTS" },
{id: 72, src: event32, category: "EVENTS" },
{id: 73, src: event33, category: "EVENTS" },



];

export default function Gallery() {

  const [activeDept, setActiveDept] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(null);

  const filteredImages =
    activeDept === "All"
      ? allImages
      : allImages.filter((img) => img.category === activeDept);
return(

 <main>

    <Helmet>
      <title>SNDF Media Gallery | Department & Work Visuals</title>
      <link rel="canonical" href="https://www.sndfndf.com/media/gallery" />
      <meta name="description" content="Explore SNDF's media gallery showcasing visuals from our departments, including SNDF Guard, OWL Surveillance, Spy Defence, and DIC training." />
    </Helmet>  

    
<div className="gallery-page">

  <div className="gallery-hero">
    <h1>SNDF Gallery</h1>
    <p>Explore our departments and work visuals</p>
  </div>

  <div className="gallery-tabs">

      {departments.map((dept)=>(
      <button
      key={dept}
      onClick={()=>setActiveDept(dept)}
      className={`tab-btn ${activeDept===dept ? "active":""}`}
      >
      {dept}
      </button>
      ))}
      
  </div>

  <div className="gallery-grid">

      {filteredImages.map((img,index)=>(

      <div className="gallery-card" key={img.id}
      onClick={()=>setCurrentIndex(index)}>

      <img src={img.src} alt="" />

      </div>
      ))}
      
  </div>

    {currentIndex!==null &&(
    <div className="lightbox">

    <span
    className="close-btn"
    onClick={()=>setCurrentIndex(null)}
    >
    ✕
    </span>

    <span
    className="nav-btn prev"
    onClick={()=>setCurrentIndex(
    currentIndex===0
    ? filteredImages.length-1
    : currentIndex-1
    )}
    >
    &#10094;
    </span>

    <img
    src={filteredImages[currentIndex].src}
    alt=""/>

    <span
    className="nav-btn next"
    onClick={()=>setCurrentIndex(
    currentIndex===filteredImages.length-1
    ? 0
    : currentIndex+1
    )}
    >
    &#10095;
    </span>

</div>
)}

</div>

</main> 
);
} 


