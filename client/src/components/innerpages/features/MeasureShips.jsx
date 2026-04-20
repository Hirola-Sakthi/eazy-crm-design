import React from "react";
import bannerImage from "/assets/images/common/measure-ships-main-img.svg";


export default function MeasureShips(){

    const defaultSectionContent = {
       titleHighlight: "Capture,",
     };
     const sectionContent = defaultSectionContent;
   
     return (
       <section className="measure-ships-section">
         <div className="measure-ships-wrap">
           <div className="measure-ships-content">
             <h2 className="measure-ships-title">
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {sectionContent.titleHighlight}
               </span>{" "}
               qualify,<br/>   and convert every lead with ease
             </h2>  
            <p className="measure-ships-subtitle">           
            Never let a potential customer slip through the cracks. The Eazy CRM captures leads from multiple sources, scores them with AI, assigns them instantly, and tracks every interaction — so your team can focus on closing, not chasing.
            </p>   
             <div className="measure-ships-buttons">
               <button className="measure-ships-primary-btn">
                SIGN UP FOR FREE{" "}
               </button>
             </div>
             <div className="measure-ships-image">
               <img src={bannerImage} alt="Banner" />
             </div>
           </div>
         </div>
       </section>
    )
}