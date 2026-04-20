

 import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
 import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title:
    "Accounting Software India — CRM with Finance Management | The Eazy CRM",
  description:
    "Complete double-entry accounting inside your CRM. GST-compliant, bank reconciliation, P&L, balance sheet, and AR/AP management — all in The Eazy CRM.",
};
export default function ZunoReportAnalysis() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">

      
        <Header4 />
        <div id="wrapper" className="wrap">
            
        </div>
        <Footer1 />
      </div>
    </>
  );
}
