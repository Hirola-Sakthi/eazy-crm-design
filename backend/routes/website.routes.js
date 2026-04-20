const express = require("express");
const router = express.Router();
const blogController = require("../controller/blog.controller");
const categoryController = require("../controller/category.controller");
const faqController = require("../controller/faq.controller");
const productController = require("../controller/product.controller");
const testimonialController = require("../controller/testimonial.controller");
const teamController = require("../controller/team.controller");
const featureController = require("../controller/feature.controller");
const pricingController = require("../controller/pricing.controller");
const integrationController = require("../controller/integration.controller");
const footerController = require("../controller/footer.controller");
const siteSectionController = require("../controller/siteSection.controller");
const heroController = require("../controller/hero.controller");
const partnerController = require('../controller/partner.controller');
const jobCtrl = require('../controller/job.controller');
const servicesController = require('../controller/services.controller');
const serviceSectionController = require('../controller/serviceSection.controller');
const pageController = require('../controller/page.controller');
const upload = require("../utils/multer.config");

router.get("/services", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await servicesController.getServices(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching services",
      error: error.message,
    });
  }
});

router.get("/service-sections/slug/:slug", serviceSectionController.getSectionsBySlug);

// ==================== Page Routes ====================
router.get("/pages/:slug", pageController.getPageBySlug);
router.get("/services/slug/:slug", servicesController.getServiceBySlug);

router.get("/blogs", async (req, res) => {
  try {
    req.query.status = "published";
    await blogController.getAllBlogs(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching blogs",
      error: error.message,
    });
  }
});

router.get("/blogs/slug/:slug", blogController.getBlogBySlug);
router.get("/blogs-per-page", blogController.getPerPageBlogs);
router.get("/blogs/related/:slug", blogController.getRelatedBlogs);

router.get("/categories", async (req, res) => {
  try {
    req.query.isActive = 'true';
    await categoryController.getAllCategories(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      error: error.message,
    });
  }
});

router.get("/categories/slug/:slug", categoryController.getCategoryBySlug);

router.get("/faqs", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await faqController.getAllFAQs(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching FAQs",
      error: error.message,
    });
  }
});

router.get("/faqs/categories", faqController.getFAQCategories);

router.get("/products", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await productController.getAllProducts(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
});

router.get("/products/featured", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.isFeatured = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await productController.getAllProducts(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching featured products",
      error: error.message,
    });
  }
});

router.get("/products/slug/:slug", productController.getProductBySlug);
router.get("/products/categories", productController.getProductCategories);

router.get("/testimonials", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await testimonialController.getAllTestimonials(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching testimonials",
      error: error.message,
    });
  }
});

router.get("/testimonials/featured", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.isFeatured = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await testimonialController.getAllTestimonials(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching featured testimonials",
      error: error.message,
    });
  }
});

router.get("/team", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await teamController.getAllTeamMembers(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching team members",
      error: error.message,
    });
  }
});

router.get("/team/departments", teamController.getDepartments);

router.get("/features", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await featureController.getAllFeatures(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching features",
      error: error.message,
    });
  }
});

router.get("/features/section/:section", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.section = req.params.section;
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await featureController.getAllFeatures(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching features",
      error: error.message,
    });
  }
});

router.get("/features/categories", featureController.getFeatureCategories);

router.get("/pricing", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await pricingController.getAllPricing(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching pricing plans",
      error: error.message,
    });
  }
});

router.get("/integrations", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await integrationController.getAllIntegrations(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching integrations",
      error: error.message,
    });
  }
});

router.get("/integrations/categories", integrationController.getIntegrationCategories);

router.get("/footer", footerController.getCompleteFooter);
router.get("/footer/sections", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await footerController.getAllFooterSections(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching footer sections",
      error: error.message,
    });
  }
});

router.get("/footer/social", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await footerController.getAllSocialLinks(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching social links",
      error: error.message,
    });
  }
});

router.get("/footer/settings", footerController.getFooterSettings);

// ==================== Site Section Routes ====================
router.get("/sections", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await siteSectionController.getAllSiteSections(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching site sections",
      error: error.message,
    });
  }
});

router.get("/sections/page/:page", siteSectionController.getPageSections);

// ==================== Hero Routes ====================
router.get("/heroes", async (req, res) => {
  try {
    req.query.isActive = 'true';
    req.query.sortBy = 'order';
    req.query.order = 'asc';
    await heroController.getAllHeroes(req, res);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching hero sections",
      error: error.message,
    });
  }
});

router.get("/heroes/page/:page", heroController.getHeroByPage);

// ==================== All Content Route ====================
// This route fetches all content for a page in one request
router.get("/page-content/:page", async (req, res) => {
  try {
    const { page } = req.params;

    const FAQ = require('../models/faq.model');
    const Product = require('../models/product.model');
    const Testimonial = require('../models/testimonial.model');
    const Team = require('../models/team.model');
    const Feature = require('../models/feature.model');
    const Pricing = require('../models/pricing.model');
    const Integration = require('../models/integration.model');
    const { FooterSection, SocialLink, FooterSettings } = require('../models/footer.model');
    const SiteSection = require('../models/siteSection.model');
    const Hero = require('../models/hero.model');
    const Blog = require('../models/blog.model');

    const [
      faqs,
      products,
      testimonials,
      team,
      features,
      pricing,
      integrations,
      footerSections,
      socialLinks,
      footerSettings,
      siteSections,
      hero,
      blogs
    ] = await Promise.all([
      FAQ.find({ isActive: true }).sort({ order: 1 }).lean(),
      Product.find({ isActive: true }).sort({ order: 1 }).lean(),
      Testimonial.find({ isActive: true }).sort({ order: 1 }).lean(),
      Team.find({ isActive: true }).sort({ order: 1 }).lean(),
      Feature.find({ isActive: true }).sort({ order: 1 }).lean(),
      Pricing.find({ isActive: true }).sort({ order: 1 }).lean(),
      Integration.find({ isActive: true }).sort({ order: 1 }).lean(),
      FooterSection.find({ isActive: true }).sort({ order: 1 }).lean(),
      SocialLink.find({ isActive: true }).sort({ order: 1 }).lean(),
      FooterSettings.findOne().lean(),
      SiteSection.find({ page: { $in: [page, 'all'] }, isActive: true }).sort({ order: 1 }).lean(),
      Hero.findOne({ page, isActive: true }).sort({ order: 1 }).lean(),
      Blog.find({ status: 'published' }).sort({ publishedAt: -1 }).limit(6).lean()
    ]);

    res.status(200).json({
      success: true,
      data: {
        faqs,
        products,
        testimonials,
        team,
        features,
        pricing,
        integrations,
        footer: {
          sections: footerSections,
          socialLinks,
          settings: footerSettings || { companyName: 'Eazy', copyrightText: '© {year} All rights reserved.' }
        },
        siteSections,
        hero,
        blogs
      }
    });
  } catch (error) {
    console.error('Error fetching page content:', error);
    res.status(500).json({
      success: false,
      message: "Error fetching page content",
      error: error.message,
    });
  }
});

router.post('/partners', upload.none(), partnerController.submitPartnerForm);
router.get("/jobs", jobCtrl.getAllPublishedJobs);
router.get("/jobs/:id", jobCtrl.getJob);
router.post("/job/apply", upload.none(), jobCtrl.submitApplication);
router.post("/upload-resume", jobCtrl.uploadResume);

module.exports = router;
