import React from "react";
import bannerImage from "/assets/images/common/possibilities-section-main-image.webp";


export default function Possibilities(){

    const defaultSectionContent = {
       titleHighlight: "Visual",
     };
     const sectionContent = defaultSectionContent;
   
     return (
       <section className="possibilities-section">
         <div className="possibilities-wrap">
           <div className="possibilities-content">
                        <div className="d-flex align-items-center justify-center">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                 Deal Management
                </span>
              </div>
            </div>
             <h2 className="possibilities-title">
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {sectionContent.titleHighlight}
               </span>{" "}
         
              Deal Pipeline Management
             </h2>  
            <p className="possibilities-subtitle">
            Most sales managers don't have a pipeline problem — they have a visibility problem. The Eazy CRM gives your entire team a real-time, visual view of every deal, at every stage, with weighted revenue forecasting built in. Move deals with drag-and-drop, track every activity, and never let a hot deal go cold again.
            </p>   
             <div className="possibilities-buttons">
               <button className="possibilities-primary-btn">
                 View Live Pipeline{" "}
               </button>
   
               <button className="possibilities-secondary-btn">
                 See CRM Features {" "}
                 <i className="icon icon-narrow unicon-arrow-right fw-bold" />
               </button>
             </div>

             <p className="possibilities-guarantee-subtitle">No credit card required · Free demo available</p>
   
             <div className="possibilities-image">
               <img src={bannerImage} alt="Banner" />
             </div>
           </div>
         </div>
       </section>
    )
}