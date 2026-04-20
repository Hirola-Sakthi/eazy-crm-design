import Context from "@/context/Context";
import "./styles/style.scss";
import "react-modal-video/scss/modal-video.scss";
import "photoswipe/dist/photoswipe.css";
import "rc-slider/assets/index.css";
import { useEffect } from "react";
import anime from "animejs";

import MobileMenu from "@/components/headers/component/MobileMenu";
import BacktoTop from "@/components/common/BacktoTop";
import { ParallaxProvider } from "react-scroll-parallax";
import ContactModal from "@/components/modals/ContactModal";
import NewsletterModal from "@/components/modals/NewsletterModal";
import SearchModal from "@/components/modals/SearchModal";
import { Route, Routes, useLocation } from "react-router-dom";
import ScrollTopBehaviour from "./components/common/ScrollToTopBehaviour";
import HomePage1 from "./pages";
import FeaturesPage from "./pages/innerPages/page-features";
import AboutPage from "./pages/innerPages/page-about";
import CareerPage from "./pages/innerPages/page-career";
import ContactPage from "./pages/innerPages/page-contact";
import Blog4ColsPage from "./pages/blogs/blog-4cols";
import BlogDetailsPage1 from "./pages/blogs/blog-details";
import SignupPage1 from "./pages/othersPages/sign-up";
import SigninPage1 from "./pages/othersPages/sign-in";
import ResetPasswordPage from "./pages/othersPages/reset-password";
import NotFoundPage from "./pages/not-found";
import CommingSoonPage from "./pages/othersPages/coming-soon";
import TermsPage from "./pages/othersPages/page-terms";
import PrivacyPage from "./pages/othersPages/page-privacy";
import ShopcheckoutPage2 from "./pages/shop/shop-checkout-2";
import ShopOrder from "./pages/shop/shop-order";
import IntegrationPage from "./pages/innerPages/page-integrations";
import CareerDetailsPage from "./pages/innerPages/page-career-detail";
import BlogCategoryPage from "./pages/blogs/blog-category";
import BlogAuthorPage from "./pages/blogs/blog-author";
import SigninPage2 from "./pages/othersPages/sign-in-2";
import SignupPage2 from "./pages/othersPages/sign-up-2";
import ResetPasswordPage2 from "./pages/othersPages/reset-password-2";
import CareerPortalPage from "./pages/innerPages/career/CareerPage";
import ServicesPage from "./pages/services";
import ServiceDetail from "./pages/services/ServiceDetail";
import DynamicPage from "./pages/DynamicPage";
import DesignPage from "./pages/innerPages/design-page";
import LeadManagement from "./pages/innerPages/lead-management/lead-management";
import DealManagement from "./pages/innerPages/deal-management/deal-management";
import SellAndBilling from "./pages/innerPages/Features-sell-pages/SellAndBilling";
import PurchaseManagement from "./pages/innerPages/Features-sell-pages/PurchaseManagement";
import ExpenseManagement from "./pages/innerPages/Features-sell-pages/ExpenseManagement";
import AccountAndFinance from "./pages/innerPages/Features-sell-pages/AccountAndFinance";
import DPDPCompliances from "./pages/innerPages/Features-sell-pages/DPDPCompliances";
import Cpq from "./pages/innerPages/cpq/cpq";
import ContactManagement from "./pages/innerPages/ContactManagement/ContactManagement";
import EmailCampaigns from "./pages/innerPages/EmailCampaigns/EmailCampaigns";
import NewComponents from "./pages/innerPages/new-components";
import InventoryManagement from "./pages/features/operate/inventory-management/InventoryManagement";
import ContractsManagement from "./pages/features/operate/contracts-management/ContractsManagement";
import AccountManagement from "./pages/innerPages/AccountManagement/AccountManagement";
import ZunoAiFeatures from "./pages/innerPages/Grow/ZunoAiFeatures";
import ZunoReportAnalysis from "./pages/innerPages/Grow/ZunoReportAnalysis";
import ZunoIntigrations from "./pages/innerPages/Grow/ZunoIntegrations";
import CustomerSuccess from "./pages/innerPages/CustomerSuccess/CustomerSuccess";
import FormsAndLandingPage from "./pages/innerPages/FormsAndLandingPage/FormsAndLandingPage";
import ChurnPrediction from "./pages/innerPages/ChurnPrediction/ChurnPrediction";
import CampaignManagement from "./pages/innerPages/CampaignManagement/CampaignManagement";
function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const elements = document.querySelectorAll("[data-anime]");

    // Intersection Observer callback function
    const handleIntersection = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const dataAnime = element.getAttribute("data-anime");

          const modifieddataAnime = dataAnime.replace(
            /anime\.stagger\((\d+),\s*\{start:\s*(\d+)\}\)/,
            "$1,$2",
          );

          if (modifieddataAnime) {
            const parseAnimeData = (data) => {
              const settings = {};
              data.split(";").forEach((param) => {
                const [key, value] = param
                  .split(":")
                  .map((item) => item.trim());
                if (key && value) {
                  settings[key] = value;
                }
              });
              return settings;
            };

            const animeSettings = parseAnimeData(modifieddataAnime);

            let targets;
            if (animeSettings.targets === ">*") {
              targets = element.children;
            } else {
              targets = element.querySelectorAll(animeSettings.targets);
            }
            // console.log(animeSettings);

            // Apply Anime.js animation
            anime({
              loop: animeSettings.loop ? true : false,
              targets: targets,
              translateX: JSON.parse(animeSettings.translateX || "[0, 0]"),
              translateY: JSON.parse(animeSettings.translateY || "[48, 0]"),
              opacity: [0, 1],
              // direction: "alternate",
              easing: animeSettings.easing || "spring(1, 80, 10, 0)",
              duration: Number(animeSettings.duration) || 450,
              delay: animeSettings.delay
                ? animeSettings.delay.includes(",")
                  ? anime.stagger(animeSettings.delay.split(",")[0] / 1, {
                    start: animeSettings.delay.split(",")[1] / 1,
                  })
                  : animeSettings.delay / 1
                : 0,
            });

            // Unobserve the element after animation triggers
            observer.unobserve(element);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0, // Trigger when 10% of the element is in view
    });

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      // Clean up the observer on component unmount
      elements.forEach((element) => {
        observer.unobserve(element);
      });
    };
  }, [pathname]);
  return (
    <>
      <Context>
        <ParallaxProvider>
          <Routes>
            <Route path="/">
              <Route index element={<HomePage1 />} />

              {/* <Route path="page-features" element={<FeaturesPage />} /> */}

              <Route path="services" element={<ServicesPage />} />
              {/* <Route path="services/:slug" element={<ServiceDetail />} /> */}

              {/* <Route path="page-pricing" element={<PricingPage />} /> */}
              <Route path="about-us" element={<AboutPage />} />
              <Route path="page-career" element={<CareerPage />} />
              <Route path="design-page" element={<DesignPage />} />

              {/* Shell section routes*/}
              <Route path="lead-management" element={<LeadManagement />} />
              <Route path="deal-management" element={<DealManagement />} />
              <Route path="cpq" element={<Cpq />} />
              <Route path="contact-management" element={<ContactManagement />} />
              <Route path="email-campaigns" element={<EmailCampaigns />} />
              <Route path="account-management" element={<AccountManagement />} />
              {/* Retain section routes*/}
              <Route path="customer-success" element={<CustomerSuccess />} />
              <Route path="forms-&-landing-pages" element={<FormsAndLandingPage />} />
              <Route path="churn-prediction" element={<ChurnPrediction />} />
              <Route path="campaign-management" element={<CampaignManagement />} />



              <Route path="new-components" element={<NewComponents />} />
              {/* Features -> Operate Section */}
              <Route path="inventory-management" element={<InventoryManagement />} />
              <Route path="contract-management" element={<ContractsManagement />} />
              {/* <Route path="e-meet" element={<EMeet />} />
              <Route path="e-sign" element={<ESign />} />
              <Route path="docs-management" element={<DocumentsManagement />} />
              <Route path="tasks-goals" element={<TasksGoals />} />
              <Route path="tickets-support" element={<TicketsSupport/>} />
              <Route path="automation" element={<Automation />} /> */}


              {/* Finance */}
              <Route path="/sales-billing" element={<SellAndBilling />} />
              <Route path="/purchase-management" element={<PurchaseManagement/>} />
              <Route path="/expense-management" element={<ExpenseManagement  />} />
              <Route path="/account-finance" element={<AccountAndFinance  />} />
              <Route path="/dpdp-complainces" element={<DPDPCompliances  />} />



              
              {/* <Route path="/customer-success" element={<CustomerSuccess />} /> */}
              {/* <Route path="/churn-prediction" element={<ChurnPrediction />} /> */}
              {/* <Route path="/forms-&-landing-pages" element={<FormsAndLandingPages />} /> */}
              

              {/* <Route path="page-career-new" element={<CareerPortalPage />} /> */}
              {/* <Route path="contact-us" element={<ContactPage />} /> */}
              {/* <Route path="page-integrations" element={<IntegrationPage />} />*/}


              <Route path="/zuno-ai-features" element={<ZunoAiFeatures />} /> 
              <Route path="/zuno-report-analysis" element={<ZunoReportAnalysis/>} /> 
              <Route path="/zuno-integrations" element={<ZunoIntigrations />} /> 

              <Route
                path="page-career-detail/:id"
                element={<CareerDetailsPage />}
              />

              <Route path="blog" element={<Blog4ColsPage />} />
              <Route path="blog-details/:id" element={<BlogDetailsPage1 />} />


              <Route
                path="blog-category/:category"
                element={<BlogCategoryPage />}
              />
              <Route path="blog-author/:author" element={<BlogAuthorPage />} />

              <Route path="sign-up" element={<SignupPage1 />} />
              <Route path="sign-in" element={<SigninPage1 />} />
              <Route path="reset-password" element={<ResetPasswordPage />} />
              <Route path="page-not-found" element={<NotFoundPage />} />
              {/* <Route path="coming-soon" element={<CommingSoonPage />} />

              <Route path="page/:slug" element={<DynamicPage />} /> */}

              <Route path="*" element={<NotFoundPage />} />
              <Route path="terms-and-conditions" element={<TermsPage />} />

              <Route path="privacy-policy" element={<PrivacyPage />} />

              {/* <Route path="sign-in-2" element={<SigninPage2 />} />

              <Route path="sign-up-2" element={<SignupPage2 />} />

              <Route path="reset-password-2" element={<ResetPasswordPage2 />} />

              <Route path="shop-checkout-2" element={<ShopcheckoutPage2 />} />
              <Route path="shop-order" element={<ShopOrder />} />
              <Route path="partner-page" element={<PartnerPage />} /> */}

              {/* main multipage */}
              {/* <Route
                path="main-multi-page"
                element={<Home1MainDemoMultiPage />}
              /> */}
            </Route>
          </Routes>
        </ParallaxProvider>
        <MobileMenu />
        <ContactModal />
        <NewsletterModal />
        <SearchModal />
        <BacktoTop />
        <ScrollTopBehaviour />
      </Context>
    </>
  );
}

export default App;
