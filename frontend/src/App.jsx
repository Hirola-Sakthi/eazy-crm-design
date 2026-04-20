import { useEffect } from "react";
import "./App.css";
import GlobalTextEditor from "./components/GlobalTextEditor";
import Layout from "./components/Layout";
import LoginAsAdmin from "./pages/LoginAsAdmin";
import Blogs from "./pages/Blogs";
import Posts from "./pages/Posts";
import PublicBlogList from "./pages/PublicBlogList";
import PublicBlogDetail from "./pages/PublicBlogDetail";
import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import FAQs from "./pages/FAQs";
import Products from "./pages/Products";
import ProductEditor from "./pages/ProductEditor";
import Testimonials from "./pages/Testimonials";
import TestimonialEditor from "./pages/TestimonialEditor";
import Team from "./pages/Team";
import TeamEditor from "./pages/TeamEditor";
import Features from "./pages/Features";
import FeatureEditor from "./pages/FeatureEditor";
import Pricing from "./pages/Pricing";
import Integrations from "./pages/Integrations";
import Heroes from "./pages/Heroes";
import HeroEditor from "./pages/HeroEditor";
import Footer from "./pages/Footer";
import Sections from "./pages/Sections";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { verifyToken } from "./redux/slices/authentication/loginslice";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import CreatePrivacyPolicy from "./pages/CreatePrivacyPolicy";
import TermsAndConditionsPage from "./pages/TermsAndConditionPage";
import CreateTermsAndConditions from "./pages/CreateTermsAndConditions";
import { PartnerList } from "./pages/PartnerList";
import JobListCMS from "./pages/JobListCMS";
import JobCreateCMS from "./pages/JobCreateCMS";
import JobEditCMS from "./pages/JobEditCMS";
import ApplicationsListCMS from "./pages/ApplicationsListCMS";
import ServiceVariable from "./pages/ServiceVariable";
import ServiceTemplate from "./pages/ServiceTemplate";
import Services from "./pages/Services";
import ServiceSectionManager from "./components/serviceSections/ServiceSectionManager";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.login);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <svg
            className="animate-spin h-12 w-12 text-primary"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-primary-dark font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? (
    <Layout>{children}</Layout>
  ) : (
    <Navigate to="/login" replace />
  );
};

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.login);

  useEffect(() => {
    // Verify token on app load
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(verifyToken());
    }
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginAsAdmin />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor"
          element={
            <ProtectedRoute>
              <GlobalTextEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <ProtectedRoute>
              <PrivacyPolicyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-privacy-policy"
          element={
            <ProtectedRoute>
              <CreatePrivacyPolicy />
            </ProtectedRoute>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <ProtectedRoute>
              <TermsAndConditionsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-terms-and-condition"
          element={
            <ProtectedRoute>
              <CreateTermsAndConditions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/blogs"
          element={
            <ProtectedRoute>
              <Blogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/posts"
          element={
            <ProtectedRoute>
              <Posts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faqs"
          element={
            <ProtectedRoute>
              <FAQs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />
        <Route
          path="/product-editor"
          element={
            <ProtectedRoute>
              <ProductEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/testimonials"
          element={
            <ProtectedRoute>
              <Testimonials />
            </ProtectedRoute>
          }
        />
        <Route
          path="/testimonial-editor"
          element={
            <ProtectedRoute>
              <TestimonialEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/team"
          element={
            <ProtectedRoute>
              <Team />
            </ProtectedRoute>
          }
        />
        <Route
          path="/team-editor"
          element={
            <ProtectedRoute>
              <TeamEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/features"
          element={
            <ProtectedRoute>
              <Features />
            </ProtectedRoute>
          }
        />
        <Route
          path="/feature-editor"
          element={
            <ProtectedRoute>
              <FeatureEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pricing"
          element={
            <ProtectedRoute>
              <Pricing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/service-variables"
          element={
            <ProtectedRoute>
              <ServiceVariable />
            </ProtectedRoute>
          }
        />
        <Route
          path="/service-template"
          element={
            <ProtectedRoute>
              <ServiceTemplate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <Services />
            </ProtectedRoute>
          }
        />
        <Route
          path="/integrations"
          element={
            <ProtectedRoute>
              <Integrations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/heroes"
          element={
            <ProtectedRoute>
              <Heroes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hero-editor"
          element={
            <ProtectedRoute>
              <HeroEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/footer"
          element={
            <ProtectedRoute>
              <Footer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sections"
          element={
            <ProtectedRoute>
              <Sections />
            </ProtectedRoute>
          }
        />
        <Route
          path="/partner-form"
          element={
            <ProtectedRoute>
              <PartnerList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/job-list"
          element={
            <ProtectedRoute>
              <JobListCMS />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-job"
          element={
            <ProtectedRoute>
              <JobCreateCMS />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-job/:id"
          element={
            <ProtectedRoute>
              <JobEditCMS />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applications"
          element={
            <ProtectedRoute>
              <ApplicationsListCMS />
            </ProtectedRoute>
          }
        />
        <Route path="/public/blogs" element={<PublicBlogList />} />
        <Route path="/public/blog/:slug" element={<PublicBlogDetail />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
