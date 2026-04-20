import Footer1 from '@/components/footers/Footer1'
import Header4 from '@/components/headers/Header4'
import RetainCustomer from '@/components/innerpages/features/RetainCustomer'
import CustomerSuccessHero from '@/components/innerpages/features/CustomerSuccessHero'
import AwardsSection  from '@/components/innerpages/features/AwardsectionSucess'
import ServiceSection from '@/components/innerpages/features/ServicesSuccess'
 import SuccessFeatures from '@/components/innerpages/features/SuccessFeatures'
import SuccessFeatures2 from '@/components/innerpages/features/SuccessFeatures2'
import React from 'react'
import SuccessWorksite from '@/components/innerpages/features/SuccessWorksite'
import SuccessNewFeatures from '@/components/innerpages/features/SuccessNewFeatures'

export const CustomerSuccess = () => {
  return (
    <>
          {/* <MetaComponent meta={metadata} /> */}
          <div >
            <Header4 />
            <div id="wrapper" className="wrap">
           <CustomerSuccessHero />
           <RetainCustomer />
           <AwardsSection />
           <ServiceSection/>
           <SuccessWorksite/>
           <SuccessFeatures/>
           <SuccessFeatures2 />
           <SuccessNewFeatures/>
             </div>
            <Footer1 />
          </div>
        </>
  )
}
