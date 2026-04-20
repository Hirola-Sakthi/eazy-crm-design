import Footer1 from "@/components/footers/Footer1";
import Header4 from "@/components/headers/Header4";
import ChurnPredictionHero from "@/components/innerpages/features/Churn PredictionHero";
import SectionContentChurnPredication from "@/components/innerpages/features/ChurnPredictionContent";
import ChurnPredictionFeatures from "@/components/innerpages/features/ChurnPredictionFeatures";

export default function ChurnPrediction(){
    return    (
        <>
        <div>
            <Header4/>
            <div id="wrapper" className="wrap">
                <ChurnPredictionHero />
                <ChurnPredictionFeatures/>
                <SectionContentChurnPredication/>                
                
            
            </div>
            <Footer1/>
        </div>

        </>
    )
}