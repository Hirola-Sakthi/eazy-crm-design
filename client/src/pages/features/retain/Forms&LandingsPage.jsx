import Footer1 from "@/components/footers/Footer1";
import Header4 from "@/components/headers/Header4";
import LandingPage from "@/components/innerpages/features/Forms&landinghero";
import FormsAndLandingPagesFaq from "@/components/innerpages/features/Forms&LandingPagesFaq";

export default function FormsAndLandingPages(){
    return (
        <>
          <div>
                    <Header4/>
                    <div id="wrapper" className="wrap">
                        <LandingPage/>
                      <FormsAndLandingPagesFaq/>             
                    </div>
                    <Footer1/>
                </div>
        </>
    )
}