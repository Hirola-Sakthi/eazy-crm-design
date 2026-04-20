import React from "react";
import bannerImage from "/assets/images/common/training-system-main-img.png";


export default function EmailCampaignOne(){

    const defaultSectionContent = {
       titleHighlight: "Rise",
     };
     const sectionContent = defaultSectionContent;
   
     return (
       <section className="email-campaign-one-section">
         <div className="email-campaign-one-wrap">
           <div className="email-campaign-one-content">
             <h2 className="email-campaign-one-title">
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {sectionContent.titleHighlight}
               </span>{" "}
                  is the online training system
               your employees will love
             </h2>  
            <p className="email-campaign-one-subtitle">           
             It’s an all-in-one system that makes training easy to create, enjoyable to take, and simple to manage
            </p>   
             <div className="email-campaign-one-buttons">
               <button className="email-campaign-one-primary-btn">
                Contact Us{" "}
               </button>
             </div>
             <div className="email-campaign-one-image">
               <img src={bannerImage} alt="Banner" />
             </div>
           </div>
         </div>
       </section>
    )
}