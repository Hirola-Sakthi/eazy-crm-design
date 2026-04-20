import Blogs from "@/components/homes/home-6/Blogs";
import Elements from "@/components/homes/home-6/Elements";
import Faq from "@/components/homes/home-6/Faq";
// import Features from "@/components/homes/home-6/Features";
import Hero from "@/components/homes/home-6/Hero";
import KeyFeatures from "@/components/homes/home-6/KeyFeatures";
import Testimonials from "@/components/homes/home-6/Testimonials";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";
import HomeFeatures from "@/components/homes/home/HomeFeatures";
import HomeThreeFeatures from "@/components/homes/home/HomeThreeFeatures";
import HomeOneFeatures from "@/components/homes/home/HomeOneFeatures";
import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import BannerBelowSection from "@/components/homes/home-6/BannerBelowSection";
import MapCardSection from "@/components/homes/home-6/MapCardSection";
import IntegrationSection from "@/components/homes/home-6/IntegratedSection";
import AiSection from "@/components/homes/home-6/AiSection";
import Capabilities from "@/components/innerpages/features/Capabilities";
import SalesOrder from "@/components/innerpages/features/SalesOrder";
import Brands from "@/components/ReusableComponents/Brands";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Cta2 from "@/components/ReusableComponents/Cta2";
import CrmMainBanner from "@/components/innerpages/features/CrmMainBanner";

const metadata = {
  title:
    "Home 6 || Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function Mainpage() {
  return (
    <>
      {/* <MetaComponent meta={metadata} /> */}
      <div
        style={{ overflow: "clip" }}
        className="uni-body page-wrapper panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 home-6 bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl-max dom-ready"
      >
        <Header4 />
        <div id="wrapper" className="wrap">
          {/* <Hero /> */}
          <CrmMainBanner/>
          <SalesOrder />
          {/* <BannerBelowSection />   */}
          {/* <MapCardSection /> */}
          {/* <IntegrationSection /> */}
          {/* <HomeOneFeatures /> */}
          <HomeFeatures />
          {/* <HomeThreeFeatures /> */}
          {/* <Features /> */}
          <AiSection />
          <Capabilities />
          <KeyFeatures />
          <Elements />
          <Testimonials />
          <Faq />
          <Brands title="Trusted by teams building better businesses" />

          <VideoComponent
            videoSrc="/assets/images/media/logo-video.mp4"
            posterImage="/assets/images/media/lexend_vid_home-6.jpg"
          />
          {/* <Blogs /> */}
          <div className="border-top"></div>
          <Cta2
            title="Run Your Entire Business Without the Chaos"
            description="Stop juggling multiple tools. Start running everything from one platform."
            primaryBtnText="Start Free Trial"
            primaryBtnLink="/"
            secondaryBtnText="Schedule a Demo"
            secondaryBtnLink="/"
          />
        </div>
        <Footer1 />
      </div>
    </>
  );
}
