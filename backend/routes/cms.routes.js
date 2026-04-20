const express = require('express');
const router = express.Router();
const blogController = require('../controller/blog.controller');
const categoryController = require('../controller/category.controller');
const uploadController = require('../controller/upload.controller');
const faqController = require('../controller/faq.controller');
const productController = require('../controller/product.controller');
const testimonialController = require('../controller/testimonial.controller');
const teamController = require('../controller/team.controller');
const featureController = require('../controller/feature.controller');
const pricingController = require('../controller/pricing.controller');
const integrationController = require('../controller/integration.controller');
const footerController = require('../controller/footer.controller');
const siteSectionController = require('../controller/siteSection.controller');
const heroController = require('../controller/hero.controller');
const privacyPolicyController = require('../controller/policies.controller');
const termsAndConditionController = require('../controller/policies.controller');
const partnerController = require('../controller/partner.controller');
const jobCtrl = require('../controller/job.controller');
const serviceSectionController = require('../controller/serviceSection.controller');
const uploadedImageController = require('../controller/uploadedImage.controller');
const pageController = require('../controller/page.controller');
const upload = require('../utils/multer.config');

const serviceController = require("../controller/services.controller");


router.get('/services/slug/:slug', serviceController.getServiceBySlug);
router.get('/service-sections/service/:serviceName', serviceSectionController.getSectionsByService);

const { protect } = require('../utils/authMiddleware');

router.use(protect);

router.post('/upload/image', upload.single('image'), uploadController.uploadImage);
router.post('/upload/editorimage', upload.single('files[0]'), uploadController.uploadEditorImage);
router.post('/upload/images', upload.array('images', 10), uploadController.uploadMultipleImages);
router.delete('/upload/image', uploadController.deleteImage);

router.get('/categories/:id', categoryController.getCategoryById);
router.put('/categories/:id', categoryController.updateCategory);
router.delete('/categories/:id', categoryController.deleteCategory);
router.post('/categories/update-counts', categoryController.updateBlogCounts);
router.post('/categories', categoryController.createCategory);
router.get('/categories', categoryController.getAllCategories);

router.get('/service-variables/:id', serviceController.getServiceVariable);
router.put('/service-variables/:id', serviceController.updateServiceVariable);
router.delete('/service-variables/:id', serviceController.deleteServiceVariable);
router.get('/service-variables', serviceController.getServiceVariables);
router.post('/service-variables', serviceController.createServiceVariable);


router.get('/service-templates/:id', serviceController.getServiceTemplate);
router.put('/service-templates/:id', serviceController.updateServiceTemplate);
router.delete('/service-templates/:id', serviceController.deleteServiceTemplate);
router.get('/service-templates', serviceController.getServiceTemplates);
router.post('/service-templates', serviceController.createServiceTemplate);


router.post('/service-templates/:id/render', serviceController.renderTemplate);
router.get('/service-templates/:id/variables', serviceController.getTemplateVariables);
router.post('/service-templates/:id/duplicate', serviceController.duplicateTemplate);

router.get('/services', serviceController.getServices);
router.post('/services', serviceController.createService);

router.put('/services/orders/bulk', serviceController.updateServiceOrders);

router.get('/services/:id', serviceController.getService);
router.put('/services/:id', serviceController.updateService);
router.delete('/services/:id', serviceController.deleteService);


router.post('/services/:id/duplicate', serviceController.duplicateService);

// Service sections management routes
router.post('/service-sections', serviceSectionController.createServiceSection);
router.get('/service-sections', serviceSectionController.getAllServiceSections);
router.get('/service-sections/:id', serviceSectionController.getServiceSectionById);
router.put('/service-sections/:id', serviceSectionController.updateServiceSection);
router.delete('/service-sections/:id', serviceSectionController.deleteServiceSection);
router.put('/service-sections/orders/bulk', serviceSectionController.updateSectionOrders);
router.patch('/service-sections/:id/toggle', serviceSectionController.toggleSectionVisibility);
router.post('/service-sections/:id/duplicate', serviceSectionController.duplicateServiceSection);

// Page management routes
router.get('/pages', pageController.getAllPages);
router.post('/pages', pageController.createPage);
router.get('/pages/:id', pageController.getPageById);
router.put('/pages/:id', pageController.updatePage);
router.delete('/pages/:id', pageController.deletePage);
router.post('/pages/:id/duplicate', pageController.duplicatePage);
router.post('/pages/:id/sections', pageController.addSectionToPage);
router.delete('/pages/:id/sections/:sectionId', pageController.removeSectionFromPage);
router.patch('/pages/:id/sections/reorder', pageController.reorderPageSections);
router.patch('/pages/:id/sections/:sectionId/toggle', pageController.togglePageSection);

// Uploaded images management routes
router.get('/uploaded-images', uploadedImageController.getAllImages);
router.get('/uploaded-images/stats', uploadedImageController.getImageStats);
router.get('/uploaded-images/:id', uploadedImageController.getImageById);
router.put('/uploaded-images/:id', uploadedImageController.updateImageMetadata);
router.delete('/uploaded-images/:id', uploadedImageController.deleteImage);
router.post('/uploaded-images/:id/increment-usage', uploadedImageController.incrementImageUsage);

// Blog management routes
router.post('/blogs', blogController.createBlog);
router.get('/blogs', blogController.getAllBlogs);
router.get('/blogs/stats', blogController.getBlogStats);
router.get('/blogs/:id', blogController.getBlogById);
router.put('/blogs/:id', blogController.updateBlog);
router.delete('/blogs/:id', blogController.deleteBlog);

// FAQ management routes
router.post('/faqs', faqController.createFAQ);
router.get('/faqs', faqController.getAllFAQs);
router.get('/faqs/categories', faqController.getFAQCategories);
router.get('/faqs/:id', faqController.getFAQById);
router.put('/faqs/:id', faqController.updateFAQ);
router.delete('/faqs/:id', faqController.deleteFAQ);
router.put('/faqs/orders/bulk', faqController.updateFAQOrders);

// Product management routes
router.post('/products', productController.createProduct);
router.get('/products', productController.getAllProducts);
router.get('/products/stats', productController.getProductStats);
router.get('/products/categories', productController.getProductCategories);
router.get('/products/:id', productController.getProductById);
router.put('/products/:id', productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);
router.put('/products/orders/bulk', productController.updateProductOrders);

// Testimonial management routes
router.post('/testimonials', testimonialController.createTestimonial);
router.get('/testimonials', testimonialController.getAllTestimonials);
router.get('/testimonials/:id', testimonialController.getTestimonialById);
router.put('/testimonials/:id', testimonialController.updateTestimonial);
router.delete('/testimonials/:id', testimonialController.deleteTestimonial);
router.put('/testimonials/orders/bulk', testimonialController.updateTestimonialOrders);

// Team management routes
router.post('/team', teamController.createTeamMember);
router.get('/team', teamController.getAllTeamMembers);
router.get('/team/departments', teamController.getDepartments);
router.get('/team/:id', teamController.getTeamMemberById);
router.put('/team/:id', teamController.updateTeamMember);
router.delete('/team/:id', teamController.deleteTeamMember);
router.put('/team/orders/bulk', teamController.updateTeamOrders);

// Feature management routes
router.post('/features', featureController.createFeature);
router.get('/features', featureController.getAllFeatures);
router.get('/features/categories', featureController.getFeatureCategories);
router.get('/features/sections', featureController.getFeatureSections);
router.get('/features/:id', featureController.getFeatureById);
router.put('/features/:id', featureController.updateFeature);
router.delete('/features/:id', featureController.deleteFeature);
router.put('/features/orders/bulk', featureController.updateFeatureOrders);

// Pricing management routes
router.post('/pricing', pricingController.createPricing);
router.get('/pricing', pricingController.getAllPricing);
router.get('/pricing/:id', pricingController.getPricingById);
router.put('/pricing/:id', pricingController.updatePricing);
router.delete('/pricing/:id', pricingController.deletePricing);
router.put('/pricing/orders/bulk', pricingController.updatePricingOrders);

// Integration management routes
router.post('/integrations', integrationController.createIntegration);
router.get('/integrations', integrationController.getAllIntegrations);
router.get('/integrations/categories', integrationController.getIntegrationCategories);
router.get('/integrations/:id', integrationController.getIntegrationById);
router.put('/integrations/:id', integrationController.updateIntegration);
router.delete('/integrations/:id', integrationController.deleteIntegration);
router.put('/integrations/orders/bulk', integrationController.updateIntegrationOrders);

// Footer management routes
router.post('/footer/sections', footerController.createFooterSection);
router.get('/footer/sections', footerController.getAllFooterSections);
router.get('/footer/sections/:id', footerController.getFooterSectionById);
router.put('/footer/sections/:id', footerController.updateFooterSection);
router.delete('/footer/sections/:id', footerController.deleteFooterSection);
router.put('/footer/sections/orders/bulk', footerController.updateFooterSectionOrders);

router.post('/footer/social', footerController.createSocialLink);
router.get('/footer/social', footerController.getAllSocialLinks);
router.put('/footer/social/:id', footerController.updateSocialLink);
router.delete('/footer/social/:id', footerController.deleteSocialLink);
router.put('/footer/social/orders/bulk', footerController.updateSocialLinkOrders);

router.get('/footer/settings', footerController.getFooterSettings);
router.put('/footer/settings', footerController.updateFooterSettings);

// Site section management routes
router.post('/sections', siteSectionController.createSiteSection);
router.get('/sections', siteSectionController.getAllSiteSections);
router.get('/sections/:id', siteSectionController.getSiteSectionById);
router.get('/sections/name/:name', siteSectionController.getSiteSectionByName);
router.put('/sections/:id', siteSectionController.updateSiteSection);
router.delete('/sections/:id', siteSectionController.deleteSiteSection);
router.put('/sections/orders/bulk', siteSectionController.updateSiteSectionOrders);
router.patch('/sections/:id/toggle', siteSectionController.toggleSectionVisibility);

// Hero management routes
router.post('/heroes', heroController.createHero);
router.get('/heroes', heroController.getAllHeroes);
router.get('/heroes/:id', heroController.getHeroById);
router.put('/heroes/:id', heroController.updateHero);
router.delete('/heroes/:id', heroController.deleteHero);
router.put('/heroes/orders/bulk', heroController.updateHeroOrders);

router.post('/privacy-policy', privacyPolicyController.createPrivacyPolicy);
router.get('/privacy-policy', privacyPolicyController.getPrivacyPolicy);
router.put('/privacy-policy/:id', privacyPolicyController.updatePrivacyPolicy);

router.post('/terms-and-condition', termsAndConditionController.createTermsAndConditions);
router.get('/terms-and-condition', termsAndConditionController.getTermsAndConditions);
router.put('/terms-and-condition/:id', termsAndConditionController.updateTermsAndConditions);

router.get("/partners", partnerController.getAllPartners);
router.get("/partners/stats", partnerController.getPartnerStats);
router.get("/partners/:id", partnerController.getPartnerById);
router.patch("/partners/:id/status", partnerController.updatePartnerStatus);

router.post("/jobs", jobCtrl.createJob);
router.get("/jobs", jobCtrl.getJobs);
router.get("/jobs/:id", jobCtrl.getJob);
router.put("/jobs/:id", jobCtrl.updateJob);
router.delete("/jobs/:id", jobCtrl.deleteJob);

router.get("/applications", jobCtrl.getApplications);
router.get("/applications/:id", jobCtrl.getApplication);
router.put("/applications/:id", jobCtrl.updateApplicationStatus);
router.delete("/applications/:id", jobCtrl.deleteApplication);

// Bulk operations
router.post("/applications/bulk-delete", jobCtrl.bulkDeleteApplications);
router.post("/applications/bulk-status", jobCtrl.bulkUpdateStatus);

module.exports = router;
