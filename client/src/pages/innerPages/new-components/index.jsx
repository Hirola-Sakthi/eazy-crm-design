import React from "react";
import { cn } from "@/lib/utils";
import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";

// Global UI Components — import and use in any feature page
import { BackgroundBeamsWithCollision } from "@/components/global/BackgroundBeamsWithCollision";
import { WordRotate } from "@/components/global/WordRotate";
import { PixelImage } from "@/components/global/PixelImage";
import FeatureRow from "@/components/global/FeatureRow";
import FeatureCards from "@/components/global/FeatureCards";
import FloatingItemsSection from "@/components/global/FloatingItemsSection";
import { InteractiveHoverButton } from "@/components/global/InteractiveHoverButton";
import { TextAnimate } from "@/components/global/TextAnimate";
import { TypingAnimation } from "@/components/global/TypingAnimation";
import BentoFeatureGrid from "@/components/global/BentoFeatureGrid";
import HorizontalScrollFeatures from "@/components/global/HorizontalScrollFeatures";
import MasonryFeatureWall from "@/components/global/MasonryFeatureWall";
import TimelineFeatures from "@/components/global/TimelineFeatures";
import SpotlightFeatures from "@/components/global/SpotlightFeatures";
import ParallaxFeatureGrid from "@/components/global/ParallaxFeatureGrid";
import AnimatedListFeatures from "@/components/global/AnimatedListFeatures";
import AccordionFaq from "@/components/global/AccordionFaq";
import GridFaqCards from "@/components/global/GridFaqCards";
import TabsFaq from "@/components/global/TabsFaq";
import MinimalistFaq from "@/components/global/MinimalistFaq";
import CarouselFaq from "@/components/global/CarouselFaq";
import CenteredHeroWithSideAnimation from "@/components/global/CenteredHeroWithSideAnimation";
import ModernHorizontalHero from "@/components/global/ModernHorizontalHero";
import FloatingCardsHero from "@/components/global/FloatingCardsHero";
import TimelineWithImages from "@/components/global/TimelineWithImages";
import MagneticFeatureDock from "@/components/global/MagneticFeatureDock";
// MagicUI Components
import { IconCloud } from "@/components/global/IconCloud";
import { OrbitingCircles } from "@/components/global/OrbitingCircles";
import { NumberTicker } from "@/components/global/NumberTicker";
import { RetroGrid } from "@/components/global/RetroGrid";
import { AnimatedShinyText } from "@/components/global/AnimatedShinyText";
import FeatureOrbit3D from "@/components/global/FeatureOrbit3D";
import LensFeatureGrid from "@/components/global/LensFeatureGrid";
import BentoPopExplosion from "@/components/global/BentoPopExplosion";
import PulseNetwork from "@/components/global/PulseNetwork";
import ScrollRevealBlueprint from "@/components/global/ScrollRevealBlueprint";
import HolographicTiltCards from "@/components/global/HolographicTiltCards";
import LiquidMorphingList from "@/components/global/LiquidMorphingList";
import ElasticFeatureSlider from "@/components/global/ElasticFeatureSlider";
import TactileSwitchBoard from "@/components/global/TactileSwitchBoard";
import SimplifySecurity from "@/components/global/SimplifySecurity";
import SplitFeatureShowcase from "@/components/global/SplitFeatureShowcase";
import GlobalScrollShowcase from "@/components/global/GlobalScrollShowcase";
import GlobalScrollShowcaseRect from "@/components/global/GlobalScrollShowcaseRect";
import FeatureTabsHorizontal from "@/components/global/FeatureTabsHorizontal";
import FeatureTabsScroll from "@/components/global/FeatureTabsScroll";
import FeatureSidebarScroll from "@/components/global/FeatureSidebarScroll";
import FeatureSidebarScrollV from "@/components/global/FeatureSidebarScrollV";
import BrandLogoHero from "@/components/global/BrandLogoHero";
import MeetingFeatureShowcase from "@/components/global/MeetingFeatureShowcase";
import GlobalCta from "@/components/global/GlobalCta";
import AboutBannerShowcase from "@/components/global/AboutBannerShowcase";
import AccordionFeatureShowcase from "@/components/global/AccordionFeatureShowcase";
import CenteredDashboardHero from "@/components/global/CenteredDashboardHero";
import MultiDeviceShowcase from "@/components/global/MultiDeviceShowcase";
import {
  Zap,
  Play,
  Check,
  Search,
  Send,
  Clock,
  Shield,
  Monitor,
  Warehouse,
  Package,
  BarChart3,
  ArrowLeftRight,
  ArrowRight,
  LockKeyholeOpen,
  RectangleEllipsis,
  Contact,
  SearchCheck,
  FingerprintPattern,
  FolderLock,
  MessageCircle,
  Mail,
  Phone,
  Video,
  Database,
  Cloud,
  Cpu,
  Layers,
  File,
  Settings,
  Globe,
  Users,
  CreditCard,
  Smartphone,
  Bot
} from "lucide-react";


const metadata = {
  title: "Component Library | The Eazy CRM",
  description: "Global UI components for The Eazy CRM.",
};

// ─── Divider between sections ─────────────────────────────────────────────────
function Label({ text }) {
  return (
    <div style={{
      padding: "10px 40px",
      background: "linear-gradient(135deg, rgb(19,56,190), rgb(42,42,114))",
      display: "flex",
      alignItems: "center",
      gap: 12,
    }}>
      <span style={{
        fontSize: 11,
        fontWeight: 800,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "rgba(255,255,255,0.5)",
      }}>Component</span>
      <span style={{ width: 1, height: 14, background: "rgba(255,255,255,0.2)" }} />
      <span style={{
        fontSize: 13,
        fontWeight: 700,
        color: "#fff",
        fontFamily: "monospace",
      }}>{text}</span>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
export default function NewComponents() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header4 />
        <div id="wrapper" className="wrap nc-page">

          {/* ── PAGE HERO ─────────────────────────────────────────────────── */}
          <div style={{
            background: "linear-gradient(135deg, rgb(19,56,190), rgb(42,42,114))",
            padding: "72px 0 56px",
            textAlign: "center",
          }}>
            <div className="container">
              <p style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(255,255,255,0.5)", marginBottom: 14 }}>
                The Eazy CRM
              </p>
              <h1 style={{ fontSize: "clamp(30px,5vw,56px)", fontWeight: 900, lineHeight: 1.1, color: "#fff", marginBottom: 14 }}>
                Component Library
              </h1>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "36px" }}>
                <span style={{ fontSize: 28, fontWeight: 900, color: "#fbbf24" }}>
                  <NumberTicker value={60} />
                </span>
                <span style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Premium UI Blocks
                </span>
              </div>
              {/* Jump nav */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                {[
                  ["#brandlogohero", "LogoHero"],
                  ["#brandlogowhite", "WhiteHero"],
                  ["#meetingshowcase", "MeetShowcase"],
                  ["#meetingshowcasewhite", "MeetWhite"],
                  ["#aboutbanner", "AboutBanner"],
                  ["#aboutwhite", "AboutWhite"],
                  ["#aboutreverse", "AboutReverse"],
                  ["#accordionfeature", "AccordionShowcase"],
                  ["#centeredhero", "CenteredHero"],
                  ["#multidevice", "MultiDevice"],
                  ["#shiny", "ShinyText"],
                  ["#beams", "BeamsBG"],
                  ["#rotate", "WordRotate"],
                  ["#pixel", "PixelImg"],
                  ["#frow", "FeatureRow"],
                  ["#fecards", "F-Cards"],
                  ["#ihb", "HoverBtn"],
                  ["#tanim", "TextAnim"],
                  ["#typing", "Typing"],
                  ["#floating", "Floating"],
                  ["#cloud", "IconCloud"],
                  ["#orbit", "Circles"],
                  ["#ticker", "Ticker"],
                  ["#retro", "RetroGrid"],
                  ["#bento", "BentoGrid"],
                  ["#hscroll", "H-Scroll"],
                  ["#masonry", "Masonry"],
                  ["#timeline", "Timeline"],
                  ["#timelineimg", "T-Images"],
                  ["#spotlight", "Spotlight"],
                  ["#parallax", "Parallax"],
                  ["#alist", "A-List"],
                  ["#mdock", "MagDock"],
                  ["#faq", "Accordion"],
                  ["#gfaq", "GridFaq"],
                  ["#tfaq", "TabsFaq"],
                  ["#mfaq", "MiniFaq"],
                  ["#cfaq", "CarouselFaq"],
                  ["#chero", "CentHero"],
                  ["#hhero", "H-Hero"],
                  ["#fchero", "FC-Hero"],
                  ["#orbit3d", "Orbit3D"],
                  ["#lensgrid", "LensGrid"],
                  ["#bentopop", "BentoPop"],
                  ["#pulsenetwork", "PulseNet"],
                  ["#blueprint", "BluePrint"],
                  ["#holographic", "Hologram"],
                  ["#liquidlist", "LiquidList"],
                  ["#elasticslider", "E-Slider"],
                  ["#switchboard", "SwitchBoard"],
                  ["#simplifysecurity", "Security"],
                  ["#splitfeature", "SplitShow"],
                  ["#scrollshowcase", "FullScroll"],
                  ["#featuretabshorizontal", "TabsSlide"],
                  ["#featuretabsscroll", "TabsScroll"],
                  ["#scrollshowcaserect", "ScrollRect"],
                  ["#sidebarsync", "SidebarSync"],
                  ["#sidebarsyncv", "SidebarSyncV"],
                  ["#globalcta", "GlobalCta"],
                ].map(([href, label]) => (
                  <a key={href} href={href} style={{
                    padding: "5px 14px",
                    borderRadius: 9999,
                    background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "rgba(255,255,255,0.85)",
                    fontSize: 12,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}>{label}</a>
                ))}
              </div>
            </div>
          </div>

          {/* ── BrandLogoHero ────────────────────────────────────────────── */}
          <Label text="BrandLogoHero" />
          <div id="brandlogohero">
            <BrandLogoHero />
          </div>

          {/* ── BrandLogoHero (Inverted) ─────────────────────────────────── */}
          <Label text="BrandLogoHero (White Variant)" />
          <div id="brandlogowhite">
            <BrandLogoHero variant="white" />
          </div>

          {/* ── MeetingFeatureShowcase ───────────────────────────────────── */}
          <Label text="MeetingFeatureShowcase" />
          <div id="meetingshowcase">
            <MeetingFeatureShowcase variant="premium-blue" />
          </div>

          <Label text="MeetingFeatureShowcase (White Variant)" />
          <div id="meetingshowcasewhite">
            <MeetingFeatureShowcase variant="white" />
          </div>

          {/* ── AboutBannerShowcase ───────────────────────────────────────── */}
          <Label text="AboutBannerShowcase" />
          <div id="aboutbanner">
            <AboutBannerShowcase variant="premium-blue" badge="WHO WE ARE" />
          </div>

          <Label text="AboutBannerShowcase (White Variant)" />
          <div id="aboutwhite">
            <AboutBannerShowcase variant="white" />
          </div>

          <div id="aboutreverse">
            <AboutBannerShowcase variant="premium-blue" reverse={true} />
          </div>

          {/* ── AccordionFeatureShowcase ──────────────────────────────────── */}
          <Label text="AccordionFeatureShowcase" />
          <div id="accordionfeature">
            <AccordionFeatureShowcase variant="white" />
          </div>

          <div id="accordionreverse">
            <AccordionFeatureShowcase variant="premium-blue" reverse={true} />
          </div>

          {/* ── CenteredDashboardHero ────────────────────────────────────── */}
          <Label text="CenteredDashboardHero" />
          <div id="centeredhero">
            <CenteredDashboardHero variant="soft-gradient" />
          </div>

          <div id="centeredheroblue">
            <CenteredDashboardHero variant="premium-blue" />
          </div>

          {/* ── MultiDeviceShowcase ───────────────────────────────────────── */}
          <Label text="MultiDeviceShowcase" />
          <div id="multidevice">
            <MultiDeviceShowcase variant="soft-gradient" />
          </div>

          <Label text="MultiDeviceShowcase (Premium Blue)" />
          <div id="multideviceblue">
            <MultiDeviceShowcase variant="premium-blue" />
          </div>

          {/* ── AnimatedShinyText ─────────────────────────────────────────── */}
          {/* Used in: InventoryFaq (FAQ Badge), various badges across the app */}
          <Label text="AnimatedShinyText" />
          <div id="shiny" style={{ padding: "64px 0", background: "#f8f9fc", textAlign: "center" }}>
            <div className="container">
              <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
                <div style={{
                  padding: "6px 16px",
                  borderRadius: "999px",
                  border: "1px solid rgba(19, 56, 190, 0.15)",
                  background: "rgba(19, 56, 190, 0.04)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgb(19, 56, 190)" }} />
                  <AnimatedShinyText className="fs-8 fw-semibold text-uppercase">
                    ✨ New Feature Released
                  </AnimatedShinyText>
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", margin: 0 }}>
                  Subtle & Premium Shimmer Effect
                </h3>
              </div>
            </div>
          </div>

          {/* ── BackgroundBeamsWithCollision ───────────────────────────────── */}
          {/* Used in: All feature page hero sections (InventoryHero, EMeetHero, etc.) */}
          <Label text="BackgroundBeamsWithCollision" />
          <div id="beams">
            <BackgroundBeamsWithCollision style={{ minHeight: 320 }}>
              <div style={{ padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 10 }}>
                <h2 style={{ fontSize: "clamp(24px,4vw,42px)", fontWeight: 900, color: "#0f172a", marginBottom: 12 }}>
                  Your Hero Headline
                </h2>
                <p style={{ color: "#475569", fontSize: 16, maxWidth: 440, margin: "0 auto 24px" }}>
                  Place any hero content on top of the animated beam background.
                </p>
                <InteractiveHoverButton>Get Started</InteractiveHoverButton>
              </div>
            </BackgroundBeamsWithCollision>
          </div>

          {/* ── WordRotate ─────────────────────────────────────────────────── */}
          {/* Used in: InventoryHero, EMeetHero, AutomationHero, and all hero sections */}
          <Label text="WordRotate" />
          <div id="rotate" style={{ padding: "64px 0", background: "#fff", textAlign: "center" }}>
            <div className="container">
              <h2 style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 900, color: "#0f172a", lineHeight: 1.15 }}>
                The future of{" "}
                <span style={{ color: "rgb(19,56,190)" }}>
                  <WordRotate words={["Sales", "CRM", "Automation", "Growth", "Revenue"]} duration={2200} />
                </span>
              </h2>
            </div>
          </div>

          {/* ── PixelImage ─────────────────────────────────────────────────── */}
          {/* Used in: All FeatureRow sections across every feature page */}
          <Label text="PixelImage" />
          <div id="pixel" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container">
              <div style={{ maxWidth: 560, margin: "0 auto" }}>
                <PixelImage src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80" />
              </div>
            </div>
          </div>

          {/* ── FeatureRow ─────────────────────────────────────────────────── */}
          {/* Used in: InventoryManagement, ContractsManagement, EMeet, ESign, Automation, Docs, Tasks, Tickets */}
          <Label text="FeatureRow" />
          <div id="frow">
            <FeatureRow
              title="Full Warehouse & Stock Control"
              description="Track and valuate your stock across multiple locations in real time."
              reverse={false}
              mediaComponent={
                <PixelImage src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80" />
              }
              featuresList={[
                { title: "Multi-Warehouse Management", desc: "Track stock across multiple godowns" },
                { title: "Real-Time Stock Tracking", desc: "Live counts and valuations" },
                { title: "Batch Expiry Management", desc: "FEFO enforcement on every order" },
                { title: "Inter-Warehouse Transfers", desc: "Move stock with approval workflows" },
              ]}
            />
          </div>

          {/* ── FeatureCards ───────────────────────────────────────────────── */}
          {/* Used in: InventoryManagement — full feature grid above the FAQ */}
          <Label text="FeatureCards" />
          <div id="fecards">
            <FeatureCards
              badge="Platform Features"
              title="Everything You Need to Scale"
              subtitle="Hover over a card to see the interaction."
              columns={3}
              features={[
                { icon: Warehouse, title: "Multi-Warehouse", desc: "Unlimited godowns with per-location stock" },
                { icon: Package, title: "Batch Tracking", desc: "Full lifecycle with FEFO enforcement" },
                { icon: Zap, title: "AI Forecasting", desc: "Demand-based reorder by Zuno AI" },
                { icon: BarChart3, title: "Live Analytics", desc: "Real-time counts and valuations" },
                { icon: Search, title: "Barcode Scanning", desc: "Instant product and batch lookup" },
                { icon: ArrowLeftRight, title: "Smart Transfers", desc: "Move stock between locations" },
              ]}
            />
          </div>

          {/* ── InteractiveHoverButton ─────────────────────────────────────── */}
          {/* Used in: Hero CTAs, InventoryHero badge area */}
          <Label text="InteractiveHoverButton" />
          <div id="ihb" style={{ padding: "64px 0", background: "#fff" }}>
            <div className="container">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "center" }}>
                <InteractiveHoverButton Icon={Zap}>Get Started Free</InteractiveHoverButton>
                <InteractiveHoverButton Icon={Play}>Watch Demo</InteractiveHoverButton>
                <InteractiveHoverButton Icon={Search}>View All Features</InteractiveHoverButton>
                <InteractiveHoverButton Icon={Send}>Contact Sales</InteractiveHoverButton>
                <InteractiveHoverButton Icon={Clock}>Schedule Session</InteractiveHoverButton>
                <InteractiveHoverButton Icon={Shield}>Secure Access</InteractiveHoverButton>
              </div>
            </div>
          </div>

          {/* ── TextAnimate ────────────────────────────────────────────────── */}
          {/* Used in: Any section heading where staggered word/character animation is needed */}
          <Label text="TextAnimate" />
          <div id="tanim" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container">
              <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
                {/* animation="blurInUp" by="word" */}
                <div style={{ textAlign: "center" }}>
                  <TextAnimate animation="blurInUp" by="word" as="h2" once={false}
                    style={{ fontSize: "clamp(24px,4vw,44px)", fontWeight: 900, color: "#0f172a", margin: 0 }}>
                    Automate Every Business Process Today
                  </TextAnimate>
                </div>
                {/* animation="slideLeft" by="word" */}
                <div style={{ textAlign: "center" }}>
                  <TextAnimate animation="slideLeft" by="word" as="h3" once={false}
                    style={{ fontSize: "clamp(20px,3vw,34px)", fontWeight: 700, color: "rgb(19,56,190)", margin: 0 }}>
                    From Simple Rules to Enterprise Flows
                  </TextAnimate>
                </div>
                {/* animation="scaleUp" by="character" */}
                <div style={{ textAlign: "center" }}>
                  <TextAnimate animation="scaleUp" by="character" as="h3" once={false}
                    style={{ fontSize: "clamp(18px,2.5vw,28px)", fontWeight: 600, color: "#0f172a", margin: 0 }}>
                    The Eazy CRM Platform
                  </TextAnimate>
                </div>
              </div>
            </div>
          </div>

          {/* ── TypingAnimation ────────────────────────────────────────────── */}
          {/* Used in: Hero headlines, section headings needing typewriter effect */}
          <Label text="TypingAnimation" />
          <div id="typing" style={{ padding: "64px 0", background: "#fff" }}>
            <div className="container">
              <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
                {/* Single string - types once */}
                <div style={{ textAlign: "center" }}>
                  <TypingAnimation as="h2" duration={70}
                    style={{ fontSize: "clamp(24px,4vw,44px)", fontWeight: 900, color: "#0f172a" }}>
                    Inventory Management
                  </TypingAnimation>
                </div>
                {/* Multi-word loop with colored rotating word inline */}
                <div style={{ textAlign: "center" }}>
                  <h2 style={{ fontSize: "clamp(22px,3.5vw,40px)", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                    Close more{" "}
                    <TypingAnimation
                      words={["Deals", "Leads", "Contracts", "Revenue"]}
                      loop
                      cursorStyle="line"
                      style={{ color: "rgb(19,56,190)" }}
                    />
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* ── FloatingItemsSection ───────────────────────────────────────── */}
          {/* Used in: Lead Management, Security, and multi-source capture features */}
          <Label text="FloatingItemsSection" />
          <div id="floating">
            <FloatingItemsSection
              badgeText="Capture"
              title="Leads From Every Source"
              description="The Eazy CRM pulls leads from your website, LinkedIn, Facebook Lead Ads, WhatsApp, and manual entry — all into one pipeline."
              buttonText={<TypingAnimation duration={60}>Learn More</TypingAnimation>}
              buttonIcon={ArrowRight}
              leftItems={[
                { icon: LockKeyholeOpen, text: "Web-to-Lead Forms", color: "#1d4ed8", positionClass: "pos-top-out" },
                { icon: RectangleEllipsis, text: "Lead Capture Bot", color: "#059669", positionClass: "pos-center-in" },
                { icon: Contact, text: "LinkedIn Lead Sync", color: "#db2777", positionClass: "pos-bottom-out" },
              ]}
              rightItems={[
                { icon: SearchCheck, text: "Meta/Facebook Ads", color: "#ea580c", positionClass: "pos-top-right" },
                { icon: FingerprintPattern, text: "Bulk CSV Import", color: "#ca8a04", positionClass: "pos-center-left" },
                { icon: FolderLock, text: "30+ Lead Fields", color: "#0284c7", positionClass: "pos-bottom-right" },
              ]}
            />
          </div>

          {/* ── IconCloud ──────────────────────────────────────────────────── */}
          <Label text="IconCloud" />
          <div id="cloud" style={{ padding: "64px 0", background: "#fff", textAlign: "center" }}>
            <div className="container flex justify-center">
              <IconCloud
                icons={[
                  Zap, Shield, Clock, MessageCircle, Mail, Phone,
                  Video, Database, Cloud, Cpu, Layers, Search, Settings, File
                ]}
              />
            </div>
          </div>

          {/* ── OrbitingCircles ────────────────────────────────────────────── */}
          <Label text="OrbitingCircles" />
          <div id="orbit" style={{ padding: "64px 0", background: "#f8f9fc", textAlign: "center" }}>
            <div className="container flex justify-center">
              <div className="relative h-[500px] w-full max-w-[600px] overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center">
                <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300 bg-clip-text text-center text-8xl font-semibold leading-none text-transparent dark:from-white dark:to-black">
                  CRM
                </span>

                <OrbitingCircles radius={80} duration={20}>
                  <File />
                  <Settings />
                  <File />
                </OrbitingCircles>

                <OrbitingCircles radius={160} duration={20} reverse>
                  <File />
                  <Settings />
                  <File />
                  <Search />
                </OrbitingCircles>
              </div>
            </div>
          </div>

          {/* ── NumberTicker ───────────────────────────────────────────────── */}
          <Label text="NumberTicker" />
          <div id="ticker" style={{ padding: "64px 0", background: "#fff", textAlign: "center" }}>
            <div className="container">
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-5xl font-bold text-primary">
                    <NumberTicker value={100} />+
                  </div>
                  <p className="text-gray-500">Enterprise Clients</p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-primary">
                    <NumberTicker value={99} decimalPlaces={1} />%
                  </div>
                  <p className="text-gray-500">Uptime Guarantee</p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-primary">
                    $<NumberTicker value={50} />M
                  </div>
                  <p className="text-gray-500">Revenue Managed</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── RetroGrid ──────────────────────────────────────────────────── */}
          <Label text="RetroGrid" />
          <div id="retro" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container flex justify-center">
              <div className="relative h-[500px] w-full overflow-hidden rounded-2xl shadow-sm border border-gray-100 bg-white">
                <div className="absolute inset-0 flex items-center justify-center z-10 text-center flex-col">
                  <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600">
                    <span>✨ The Future of CRM is Here</span>
                  </AnimatedShinyText>
                  <h2 className="mt-4 text-5xl font-bold tracking-tight text-gray-900">
                    Built for Performance
                  </h2>
                </div>
                <RetroGrid />
              </div>
            </div>
          </div>
          {/* ── BentoFeatureGrid ───────────────────────────────────────────── */}
          <Label text="BentoFeatureGrid" />
          <div id="bento" style={{ padding: "64px 0", background: "#fff" }}>
            <div className="container">
              <BentoFeatureGrid
                columns={3}
                features={[
                  { icon: <Zap />, title: "Automated Triggers", description: "Set up complex workflows with 100+ native triggers." },
                  { icon: <Shield />, title: "Safe & Secure", description: "Your data is encrypted with enterprise-grade protocols." },
                  { icon: <Monitor />, title: "Mobile Access", description: "Stay connected to your business from any device." },
                  { icon: <BarChart3 />, title: "Live Analytics", description: "Track your performance with real-time data visualisations." },
                  { icon: <Warehouse />, title: "Inventory Sync", description: "Keep your stock levels consistent across all warehouses." },
                  { icon: <SearchCheck />, title: "Lead Discovery", description: "Find and capture high-quality leads automatically." },
                ]}
              />
            </div>
          </div>
          {/* ── HorizontalScrollFeatures ───────────────────────────────────── */}
          <Label text="HorizontalScrollFeatures" />
          <div id="hscroll">
            <div style={{ textAlign: "center", padding: "64px 0 0" }}>
              <h2 className="h1 fw-bold">Experience the Flow</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Scroll down to see the features slide horizontally.</p>
            </div>

            <HorizontalScrollFeatures
              features={[
                { icon: <Zap />, title: "Automated Workflows", description: "Seamless triggers for every business event." },
                { icon: <Shield />, title: "Bank-Grade Security", description: "Encryption that exceeds industry standards." },
                { icon: <Monitor />, title: "Universal Access", description: "Works perfectly on desktop, tablet, and mobile." },
                { icon: <BarChart3 />, title: "Real-time Metrics", description: "Live data feeds directly to your dashboard." },
                { icon: <Warehouse />, title: "Global Inventory", description: "Unified stock control across all continents." },
                { icon: <SearchCheck />, title: "Lead Intelligence", description: "Identify high-intent prospects in seconds." },
                { icon: <Globe />, title: "International Scale", description: "Scale your business across multiple languages." },
                { icon: <Layers />, title: "Modular Engine", description: "Only pay for the features you actually need." },
              ]}
            />
          </div>
          {/* ── MasonryFeatureWall ─────────────────────────────────────────── */}
          <Label text="MasonryFeatureWall" />
          <div id="masonry" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Dynamic Feature Wall</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>An adaptive masonry layout for media-rich feature highlights.</p>
            </div>
            <MasonryFeatureWall
              features={[
                {
                  title: "Real-time Sales Insights",
                  description: "Monitor your pipeline with every single update.",
                  media: <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" alt="img" />
                },
                {
                  title: "Seamless Cloud Sync",
                  description: "Access your business data anywhere in the world.",
                  media: <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80" alt="img" />
                },
                {
                  title: "Smart Notifications",
                  description: "Never miss a deal with instant WhatsApp alerts.",
                  media: <img src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=600&q=80" alt="img" />
                },
                {
                  title: "Advanced Team Collab",
                  description: "Keep your sales team aligned on every prospect.",
                  media: <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" alt="img" />
                },
                {
                  title: "Secure Document Vault",
                  description: "Protect your sensitive contracts with bank-grade security.",
                  media: <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80" alt="img" />
                },
                {
                  title: "Predictive Analytics",
                  description: "Leverage AI to forecast your upcoming revenue.",
                  media: <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" alt="img" />
                },
              ]}
            />
          </div>

          {/* ── TimelineFeatures ───────────────────────────────────────────── */}
          <Label text="TimelineFeatures" />
          <div id="timeline" style={{ padding: "80px 0", background: "#f8fafc" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Company Evolution</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Track your milestones with a premium vertical progression and liquid glow effects.</p>
            </div>
            <TimelineFeatures
              lineThickness="4px"
              primaryColor="rgb(19, 56, 190)"
              accentColor="rgb(42, 42, 114)"
              events={[
                { year: "2024", iconName: "Zap", title: "Founded with Vision", description: "Hirola was born with the mission to revolutionize CRM automation for SMBs." },
                { year: "2025", iconName: "Globe", title: "Global Expansion", description: "Scale beyond borders with multi-currency and 15+ language support." },
                { year: "2026", iconName: "ShieldCheck", title: "Enterprise Grade", description: "Achieved SOC2 compliance and launched banking-sector security protocols." },
                { year: "2027", iconName: "BarChart3", title: "AI Revolution", description: "Integrated predictive revenue forecasting powered by deep-learning models." }
              ]}
            />
          </div>

          <Label text="TimelineWithImages" />
          <div id="timelineimg" style={{ padding: "100px 0", background: "#fff" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "64px" }}>
              <h2 className="h1 fw-bold">Success Roadmap</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>A media-rich progression featuring symmetric image highlights and liquid flow.</p>
            </div>
            <TimelineWithImages
              primaryColor="rgb(19, 56, 190)"
              accentColor="rgb(42, 42, 114)"
              lineThickness="5px"
              events={[
                {
                  year: "1",
                  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                  iconName: "Rocket",
                  title: "Strategic Launch",
                  description: "Establish core infrastructure and finalize high-performance architectural blue-prints."
                },
                {
                  year: "2",
                  image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                  iconName: "Activity",
                  title: "Market Penetration",
                  description: "Scale user acquisition by 300% through automated lead harvesting engines."
                },
                {
                  year: "3",
                  image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
                  iconName: "Server",
                  title: "Data Integrity",
                  description: "Implement distributed node clusters and bank-grade data vaulting protocols."
                },
                {
                  year: "4",
                  image: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=800&q=80",
                  iconName: "Trophy",
                  title: "Industry Leadership",
                  description: "Recognized as the #1 automated CRM suite by Global Enterprise Review."
                }
              ]}
            />
          </div>
          {/* ── SpotlightFeatures ───────────────────────────────────────────── */}
          <Label text="SpotlightFeatures" />
          <div id="spotlight" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Interactive Intelligence</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Cursor-following spotlight effects for high-intent interactions.</p>
            </div>
            <SpotlightFeatures
              features={[
                {
                  icon: <Zap />,
                  title: "Instant Automation",
                  description: "Trigger complex workflows with a single click or event."
                },
                {
                  icon: <Shield />,
                  title: "Adaptive Security",
                  description: "Real-time threat detection and automated IP blocking."
                },
                {
                  icon: <Globe />,
                  title: "Global Reach",
                  description: "Connect with customers across 190+ countries effortlessly."
                },
                {
                  icon: <BarChart3 />,
                  title: "Deep Analytics",
                  description: "Uncover hidden patterns in your sales data with AI."
                },
                {
                  icon: <Layers />,
                  title: "Modular Scaling",
                  description: "Grow your platform as your business needs evolve."
                },
                {
                  icon: <Monitor />,
                  title: "Omnichannel Support",
                  description: "Unified inbox for WhatsApp, Email, and Social Media."
                },
              ]}
            />
          </div>
          {/* ── ParallaxFeatureGrid ─────────────────────────────────────────── */}
          <Label text="ParallaxFeatureGrid" />
          <div id="parallax" style={{ padding: "64px 0", background: "#fff" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Immersion & Depth</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Experience premium 3D parallax interactions that react to your touch.</p>
            </div>
            <ParallaxFeatureGrid
              features={[
                {
                  icon: <Zap />,
                  title: "Rapid Execution",
                  description: "Move at the speed of thought with our high-performance CRM engine."
                },
                {
                  icon: <Shield />,
                  title: "Encrypted Future",
                  description: "Quantum-ready encryption for the next generation of business data."
                },
                {
                  icon: <BarChart3 />,
                  title: "Visual Intelligence",
                  description: "See beyond the data with our immersive visual analytics suite."
                },
              ]}
            />
          </div>
          {/* ── AnimatedListFeatures ────────────────────────────────────────── */}
          <Label text="AnimatedListFeatures" />
          <div id="alist" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Fluid Communication</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Responsive lists with spring-based entrance and interactive hover reveals.</p>
            </div>
            <AnimatedListFeatures
              features={[
                {
                  icon: <Zap />,
                  title: "Instant Trigger Engine",
                  description: "Fire off complex multi-step workflows the moment a lead is captured."
                },
                {
                  icon: <Shield />,
                  title: "Identity Protection",
                  description: "Advanced biometrics and 2FA integration for every user account."
                },
                {
                  icon: <Globe />,
                  title: "Regional Optimization",
                  description: "Automatically route traffic to the nearest global data center."
                },
                {
                  icon: <Monitor />,
                  title: "Remote Sync",
                  description: "Keep your entire distributed team aligned with live updates."
                },
              ]}
            />
          </div>
          {/* ── MagneticFeatureDock ────────────────────────────────────────── */}
          <Label text="MagneticFeatureDock" />
          <div id="mdock" style={{ background: "#f8f9fc" }}>
            <MagneticFeatureDock
              title="Platform Ecosystem"
              subtitle="Experience the tactile responsiveness of our global middleware architecture."
              features={[
                { iconName: "Bot", title: "AI Core", description: "Self-learning neural processing for sales automation." },
                { iconName: "Cloud", title: "Cloud Mesh", description: "Distributed anycast network with edge compute." },
                { iconName: "FingerprintPattern", title: "BioAuth", description: "Next-gen biometric security for enterprise access." },
                { iconName: "Database", title: "Vault Sync", description: "Real-time encrypted ledger for financial integrity." },
                { iconName: "Globe", title: "Global CDN", description: "Ultra-low latency content delivery mesh." },
                { iconName: "ArrowLeftRight", title: "OmniChannel", description: "Seamless data routing across all customer touchpoints." },
              ]}
            />
          </div>
          {/* ── AccordionFaq ────────────────────────────────────────────────── */}
          <Label text="AccordionFaq" />
          <div id="faq" style={{ padding: "64px 0", background: "#fff" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Common Questions</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Premium collapse animations for your knowledge base or FAQ section.</p>
            </div>
            <AccordionFaq
              faqs={[
                {
                  question: "How does the AI lead-scoring work?",
                  answer: "Our engine analyzes 50+ data points including industry, company size, and engagement patterns to assign a probability score to every prospect."
                },
                {
                  question: "Can I integrate with my existing CRM?",
                  answer: "Yes, we support native 1-click integrations with Salesforce, HubSpot, and Pipedrive, plus a robust API for custom setups."
                },
                {
                  question: "What kind of support do you provide?",
                  answer: "All plans include 24/7 priority support via chat and email, while Enterprise customers get a dedicated success manager."
                },
                {
                  question: "Is my data secure and compliant?",
                  answer: "Absolutely. We are SOC2 Type II and GDPR compliant, using AES-256 encryption at rest and TLS 1.3 in transit."
                },
              ]}
            />
          </div>
          {/* ── GridFaqCards ────────────────────────────────────────────────── */}
          <Label text="GridFaqCards" />
          <div id="gfaq" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Additional Resources</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>An alternative FAQ layout using high-impact cards for better scanability.</p>
            </div>
            <GridFaqCards
              faqs={[
                {
                  icon: <BarChart3 />,
                  question: "How detailed are the reports?",
                  answer: "Our reports cover everything from individual lead conversion rates to global revenue forecasts with drill-down capability."
                },
                {
                  icon: <Cpu />,
                  question: "Do you have a public API?",
                  answer: "Yes, we offer a comprehensive REST API with documentation and SDKs for Node.js, Python, and Ruby."
                },
                {
                  icon: <Users />,
                  question: "Can I manage multiple teams?",
                  answer: "Absolutely. Our 'Workspaces' feature allows you to segment your CRM into different business units or sales teams."
                },
                {
                  icon: <CreditCard />,
                  question: "What payment methods do you accept?",
                  answer: "We accept all major credit cards, wire transfers for annual plans, and localized payment options via Stripe."
                },
              ]}
            />

          </div>

          {/* ── TabsFaq ────────────────────────────────────────────────────── */}
          <Label text="TabsFaq" />
          <div id="tfaq" style={{ padding: "64px 0", background: "#fff" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Categorized Resources</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>Efficiently organize large FAQ collections into smooth, interactive tabs.</p>
            </div>
            <TabsFaq
              categories={[
                {
                  title: "Sales & CRM",
                  faqs: [
                    {
                      question: "How do I import my existing leads?",
                      answer: "You can import leads via CSV, Excel, or directly through our native integrations with LinkedIn and Meta Ads."
                    },
                    {
                      question: "Can I customize the sales stages?",
                      answer: "Yes, our pipeline manager allows you to create custom stages, drag-and-drop deals, and set automated triggers for each movement."
                    }
                  ]
                },
                {
                  title: "Inventory",
                  faqs: [
                    {
                      question: "Does it support multi-warehouse tracking?",
                      answer: "Absolutely. You can manage stock across unlimited locations with real-time transfer and approval workflows."
                    },
                    {
                      question: "What is 'Batch Expiry' management?",
                      answer: "It's a feature that enforces FEFO (First Expiry, First Out) by tracking batch numbers and manufacturing dates on every order."
                    }
                  ]
                },
                {
                  title: "Security",
                  faqs: [
                    {
                      question: "Where is my data stored?",
                      answer: "Data is hosted on enterprise-grade AWS servers with regional replication and automated daily backups."
                    },
                    {
                      question: "Do you offer Two-Factor Authentication?",
                      answer: "Yes, all accounts can enable 2FA via SMS, Email, or Authenticator apps like Google Authenticator and Authy."
                    }
                  ]
                }
              ]}
            />
          </div>

          {/* ── MinimalistFaq ────────────────────────────────────────────────── */}
          <Label text="MinimalistFaq" />
          <div id="mfaq" style={{ padding: "64px 0", background: "#f8f9fc" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Clean Clarity</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>An ultra-minimalist approach for focused support and deep engagement.</p>
            </div>
            <MinimalistFaq
              faqs={[
                {
                  question: "What makes The Eazy CRM different?",
                  answer: "We focus on radical simplicity and deep automation. Our platform is built to be used by any business owner, not just data scientists."
                },
                {
                  question: "How long does the implementation take?",
                  answer: "Most SMBs are up and running in less than 24 hours. Our onboarding wizards guide you through every step of the data migration."
                },
                {
                  question: "Is there a limit to the number of users?",
                  answer: "No. Our enterprise-ready infrastructure allows for unlimited users and unlimited data capture without performance degradation."
                },
                {
                  question: "Can I cancel my subscription anytime?",
                  answer: "Yes, we offer flexible month-to-month billing. No lock-in contracts, no hidden fees — just straightforward CRM power."
                },
              ]}
            />
          </div>

          {/* ── CarouselFaq ────────────────────────────────────────────────── */}
          <Label text="CarouselFaq" />
          <div id="cfaq" style={{ padding: "64px 0", background: "#fdfdfd" }}>
            <div className="container" style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 className="h1 fw-bold">Immersive FAQ Gallery</h2>
              <p className="fs-5" style={{ color: "#64748b" }}>An elegant, high-impact carousel for showcasing your most important answers.</p>
            </div>
            <CarouselFaq
              faqs={[
                {
                  question: "How do I get started with the Free Trial?",
                  answer: "Simply click 'Get Started' and enter your email. You'll get full access to all premium features for 14 days, no credit card required."
                },
                {
                  question: "Does the AI assistant learn from my data?",
                  answer: "Yes, our Zuno AI models are fine-tuned on your specific business context while maintaining strict data isolation and privacy."
                },
                {
                  question: "Can I upgrade my plan at any time?",
                  answer: "Absolutely. You can switch plans instantly from your dashboard. We'll automatically prorate any existing balance on your account."
                },
                {
                  question: "What kind of support comes with the Pro plan?",
                  answer: "Pro users get 24/7 priority chat support, a dedicated Slack channel for their team, and 1-on-1 strategy sessions every quarter."
                },
              ]}
            />
          </div>

          {/* ── CenteredHeroWithSideAnimation ─────────────────────────────────── */}
          <Label text="CenteredHeroWithSideAnimation" />
          <div id="chero" style={{ padding: "64px 0", background: "#fff" }}>
            <CenteredHeroWithSideAnimation
              title="Modern Business Spend Under Control"
              titleHighlight="Business"
              description="Gain visibility and control over every spend like never before with our premium enterprise features."
              centerImageSrc="/assets/images/common/theEazy/footer-main-logo.svg"
              primaryButtonText="Get Started Now"
              secondaryButtonText="Book a Demo"
              leftAnimationSpeed={20}
              rightAnimationSpeed={30}
              leftComponents={[
                <div key="c1">
                  <div className="hero-side-icon"><BarChart3 size={32} /></div>
                  <h4 className="fw-bold mb-1">Live Analytics</h4>
                  <p className="fs-8 text-muted">Track performance in real-time</p>
                </div>,
                <div key="c2">
                  <div className="hero-side-icon"><Shield size={32} /></div>
                  <h4 className="fw-bold mb-1">Secure Vault</h4>
                  <p className="fs-8 text-muted">Bank-grade data protection</p>
                </div>,
                <div key="c3">
                  <div className="hero-side-icon"><Cloud size={32} /></div>
                  <h4 className="fw-bold mb-1">Cloud Sync</h4>
                  <p className="fs-8 text-muted">Access from anywhere world</p>
                </div>
              ]}
              rightComponents={[
                <div key="c4">
                  <div className="hero-side-icon"><Zap size={32} /></div>
                  <h4 className="fw-bold mb-1">Fast Engine</h4>
                  <p className="fs-8 text-muted">High performance backend</p>
                </div>,
                <div key="c5">
                  <div className="hero-side-icon"><Smartphone size={32} /></div>
                  <h4 className="fw-bold mb-1">Mobile Native</h4>
                  <p className="fs-8 text-muted">Full control on the go</p>
                </div>,
                <div key="c6">
                  <div className="hero-side-icon"><Bot size={32} /></div>
                  <h4 className="fw-bold mb-1">AI Insights</h4>
                  <p className="fs-8 text-muted">Smart spend recommendations</p>
                </div>
              ]}
            />
          </div>

          {/* ── ModernHorizontalHero ─────────────────────────────────────────── */}
          <Label text="ModernHorizontalHero" />
          <div id="hhero" style={{ padding: "64px 0", background: "#f8fafc" }}>
            <ModernHorizontalHero
              title="The Future of CRM is Horizontal"
              titleHighlight="Horizontal"
              description="A premium hero variant with 9:16 masonry-style background cards that animate horizontally for maximum depth and visual impact."
              primaryButtonText="Experience the Flow"
              secondaryButtonText="View Documentation"
              topScrollSpeed={35}
              bottomScrollSpeed={45}
              topFeatures={[
                { iconName: "Zap", title: "Instant Triggers", desc: "Automate workflows across every sales channel.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" },
                { iconName: "Shield", title: "Enterprise Guard", desc: "Advanced security protocols for your data.", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80" },
                { iconName: "BarChart3", title: "Visual IQ", desc: "Insights powered by Zuno AI analytics engine.", image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=600&q=80" },
              ]}
              bottomFeatures={[
                { iconName: "Users", title: "Team Connect", desc: "Seamless collaboration across departments.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
                { iconName: "Smartphone", title: "On-the-go", desc: "Full CRM power in your pocket with native apps.", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80" },
                { iconName: "Globe", title: "Global Reach", desc: "Scale your business to any country instantly.", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80" },
              ]}
            />
          </div>

          {/* ── FloatingCardsHero ─────────────────────────────────────────── */}
          <Label text="FloatingCardsHero" />
          <div id="fchero" style={{ background: "#f8fafc" }}>
            <FloatingCardsHero
              badgeText="Modern Enterprise Solutions"
              titleHighlight="Build"
              titleSecondary="Scalable\nSystems Faster"
              description="Empower your technical teams with automated deployments,\nsecure cloud infrastructure, and real-time observability."
              buttonText="Start Building Now"
              bottomText="Free for open source projects"
              features={[
                { iconName: "Cpu", title: "Compute Engine", desc: "Auto-scaling nodes", color: "#6366f1", pos: "tl" },
                { iconName: "Lock", title: "Zero Trust", desc: "Identity-based security", color: "#10b981", pos: "ml" },
                { iconName: "HardDrive", title: "Block Storage", desc: "High-IOPS SAN", color: "#f59e0b", pos: "bl" },
                { iconName: "Activity", title: "Live Metrics", desc: "EBPF-based monitoring", color: "#ef4444", pos: "tr" },
                { iconName: "Network", title: "Global Mesh", desc: "Anycast network routing", color: "#8b5cf6", pos: "mr" },
                { iconName: "Cloud", title: "Multi-Cloud", desc: "Native AWS/GCP/Azure", color: "#06b6d4", pos: "br" }
              ]}
            />
          </div>

        </div>
        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Feature Orbit 3D" />
        <section className="py-20 bg-white" id="orbit3d">
          <div className="container-fluid">
            <FeatureOrbit3D
              features={[
                {
                  id: 1,
                  iconName: "Bot",
                  title: "AI Automations",
                  description: "Self-learning workflows that predict next steps and automate repetitive data entry.",
                  tags: ["Predictive", "Autonomous"]
                },
                {
                  id: 2,
                  iconName: "Globe",
                  title: "Global Mesh",
                  description: "Distributed high-speed network for instant data sync across the planet.",
                  tags: ["Ultra-Low Latency", "CDNX"]
                },
                {
                  id: 3,
                  iconName: "Shield",
                  title: "Security Vault",
                  description: "Military-grade encryption for every document and communication channel.",
                  tags: ["AES-256", "Zero Trust"]
                },
                {
                  id: 4,
                  iconName: "Smartphone",
                  title: "Omni-Channel",
                  description: "Seamlessly transition between mobile, desktop, and smart devices.",
                  tags: ["Cross-Platform", "PWA"]
                },
                {
                  id: 5,
                  iconName: "BarChart3",
                  title: "Analytics Core",
                  description: "Real-time data visualization and financial forecasting engines.",
                  tags: ["Big Data", "Predictive BI"]
                },
                {
                  id: 6,
                  iconName: "SearchCheck",
                  title: "Quantum Search",
                  description: "Instant indexing and retrieval of millions of records in milliseconds.",
                  tags: ["Elastic", "Multi-Index"]
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Lens Feature Grid" />
        <section className="py-20 bg-white" id="lensgrid">
          <div className="container">
            <LensFeatureGrid
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Lead Scoring",
                  description: "Automated lead prioritization based on behavior and intent.",
                  detailDescription: "Uses 128-point vector analysis to predict closing probability with 94% accuracy."
                },
                {
                  id: 2,
                  iconName: "BarChart3",
                  title: "Revenue Flow",
                  description: "Real-time visibility into every stage of your sales pipeline.",
                  detailDescription: "Integrates directly with your bank and ERP to track cash flow against forecasted quotas."
                },
                {
                  id: 3,
                  iconName: "Users",
                  title: "Client Mesh",
                  description: "A 360-degree view of every client interaction and touchpoint.",
                  detailDescription: "Aggregates email, Slack, LinkedIn, and calls into a single unified timeline per contact."
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Bento Pop Explosion" />
        <section className="py-20 bg-white" id="bentopop">
          <div className="container">
            <BentoPopExplosion
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Smart Workflow",
                  description: "AI-driven task automation that learns from your team's best performers.",
                  tags: ["Autonomous", "ML-Powered"]
                },
                {
                  id: 2,
                  iconName: "BarChart3",
                  title: "Visual Analytics",
                  description: "Dynamic charts and graphs that transform raw data into clear business strategy.",
                  tags: ["Real-time", "BI"]
                },
                {
                  id: 3,
                  iconName: "Globe",
                  title: "Client Sync",
                  description: "Automated synchronization of client data across every integrated platform.",
                  tags: ["Cloud-Native", "Omni-Channel"]
                },
                {
                  id: 4,
                  iconName: "Shield",
                  title: "Security Hub",
                  description: "Military-grade encryption for every document and communication channel.",
                  tags: ["AES-256", "Secure"]
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Pulse Network" />
        <section className="py-20 bg-white" id="pulsenetwork">
          <div className="container">
            <PulseNetwork
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Neural Routing",
                  description: "AI-driven communication optimization that finds the fastest path for every data packet."
                },
                {
                  id: 2,
                  iconName: "Users",
                  title: "Contact Fusion",
                  description: "Automatically merges disparate social and email profiles into a single identity."
                },
                {
                  id: 3,
                  iconName: "CreditCard",
                  title: "Revenue Hub",
                  description: "A central nexus for all financial transactions and subscription lifecycles."
                },
                {
                  id: 4,
                  iconName: "LockKeyholeOpen",
                  title: "Security Lattice",
                  description: "Interconnected layers of biometric and behavioral verification."
                },
                {
                  id: 5,
                  iconName: "Globe",
                  title: "Global Node",
                  description: "Instant edge-computing synchronization for worldwide offices."
                },
                {
                  id: 6,
                  iconName: "BarChart3",
                  title: "Quantum Analytics",
                  description: "Non-linear data processing that reveals deep-hidden business trends."
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Scroll Reveal Blueprint" />
        <section className="py-20 bg-white" id="blueprint">
          <div className="container">
            <ScrollRevealBlueprint
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Lead Scoring Engine",
                  description: "Proprietary algorithms that assign real-time value to every inbound prospect.",
                  tags: ["Predictive", "AI"]
                },
                {
                  id: 2,
                  iconName: "BarChart3",
                  title: "Revenue Forecast",
                  description: "Dynamic visual models that predict future cashflow based on historical sales data.",
                  tags: ["Analytics", "Finance"]
                },
                {
                  id: 3,
                  iconName: "Globe",
                  title: "Global CRM Mesh",
                  description: "Instant synchronization between worldwide sales nodes and the central database.",
                  tags: ["Distributed", "High-Sync"]
                },
                {
                  id: 4,
                  iconName: "Phone",
                  title: "Omni-Channel Voice",
                  description: "Seamlessly transition between desktop calls, mobile, and VOIP without interruption.",
                  tags: ["Communication", "Real-Time"]
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Holographic Tilt Cards" />
        <section className="py-20 bg-white" id="holographic">
          <div className="container">
            <HolographicTiltCards
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Smart Pipeline",
                  description: "AI-driven lead scoring that predicts closing probability with 94% accuracy.",
                  tags: ["Autonomous", "Sales-Tech"]
                },
                {
                  id: 2,
                  iconName: "BarChart3",
                  title: "Revenue Hub",
                  description: "A central nexus for all financial transactions and subscription lifecycles.",
                  tags: ["Fintech", "BI-Core"]
                },
                {
                  id: 3,
                  iconName: "Users",
                  title: "Client Mesh",
                  description: "A 360-degree view of every client interaction and touchpoint.",
                  tags: ["CRM-Global", "360-View"]
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Liquid Morphing List" />
        <section className="py-20 bg-white" id="liquidlist">
          <div className="container">
            <LiquidMorphingList
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Lead Capture",
                  description: "Instantly ingest leads from any source with zero data loss or latency.",
                  tags: ["Ultra-Fast", "Inbound"]
                },
                {
                  id: 2,
                  iconName: "Activity",
                  title: "Smart Routing",
                  description: "Direct every prospect to the perfect sales rep based on expertise and availability.",
                  tags: ["Optimized", "ML-Logic"]
                },
                {
                  id: 3,
                  iconName: "CreditCard",
                  title: "Revenue Sync",
                  description: "Automated synchronization of financial data across 500+ integrated bank platforms.",
                  tags: ["Secure", "Cloud-Native"]
                },
                {
                  id: 4,
                  iconName: "Shield",
                  title: "Security Lattice",
                  description: "Military-grade encryption and zero-trust protocol for all system access points.",
                  tags: ["AES-256", "Secure"]
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Elastic Feature Slider" />
        <section className="py-20 bg-white" id="elasticslider">
          <div className="container">
            <ElasticFeatureSlider
              features={[
                {
                  id: 1,
                  iconName: "Brain",
                  title: "AI Intelligence",
                  description: "Our proprietary neural core analyzes 1M+ data points per second to deliver actionable sales insights.",
                  tags: ["Neural-Core", "Real-Time"]
                },
                {
                  id: 2,
                  iconName: "Globe",
                  title: "Global Scale",
                  description: "Deploy across 150+ countries with localized tax compliance and multi-currency support out of the box.",
                  tags: ["Global-Ready", "Fintech"]
                },
                {
                  id: 3,
                  iconName: "Lock",
                  title: "Bank-Grade Security",
                  description: "Your data is protected by AES-256 encryption and multi-factor biometric authentication protocols.",
                  tags: ["Zero-Trust", "Secure"]
                },
                {
                  id: 4,
                  iconName: "Layers",
                  title: "Instant Integration",
                  description: "Connect your existing stack in minutes with our 500+ pre-built native ecosystem connectors.",
                  tags: ["No-Code", "API-First"]
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Tactile Switch Board" />
        <section className="py-20 bg-white" id="switchboard">
          <div className="container">
            <TactileSwitchBoard
              features={[
                {
                  id: 1,
                  iconName: "Zap",
                  title: "Lead Scoring",
                  description: "A neural-weighted engine that assigns value to every inbound signal.",
                  techSpecs: ["BERT-based NLP", "Real-time Processing", "94% Confidence Interval"],
                  apiEndpoint: "/api/v1/intelligence/scoring"
                },
                {
                  id: 2,
                  iconName: "DollarSign",
                  title: "Revenue Core",
                  description: "The financial engine room handling complex subscription lifecycles.",
                  techSpecs: ["PCI-DSS Compliant", "Multi-Currency Ledger", "Instant Settlement"],
                  apiEndpoint: "/api/v1/finance/revenue"
                },
                {
                  id: 3,
                  iconName: "RefreshCcw",
                  title: "Client Sync",
                  description: "Bi-directional synchronization with any CRM of record via REST or WebSocket.",
                  techSpecs: ["Webhooks Ready", "OAuth 2.0 Auth", "<200ms Latency"],
                  apiEndpoint: "/api/v1/connectivity/sync"
                }
              ]}
            />
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────────── */}
        <Label text="Simplify Security" />
        <section className="py-20 bg-white" id="simplifysecurity">
          <div className="container">
            <SimplifySecurity
              titleHighlight="Simplify"
              titleText="Your Security Operations"
              description="Whether you’re working toward your first SOC 2 audit or running a security and compliance program at enterprise scale, we're here to do the heavy lifting."
              featuresData={[
                {
                  title: "Advanced Protection",
                  desc: "Monitor threats, prevent attacks, and stay secure with real-time protection.",
                  img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                  linkText: "Learn more",
                  linkUrl: "#"
                },
                {
                  title: "Threat Detection",
                  desc: "Identify vulnerabilities early with intelligent threat analysis.",
                  img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                  linkText: "Learn more",
                  linkUrl: "#"
                },
                {
                  title: "Data Security",
                  desc: "Protect sensitive data with enterprise-grade encryption and controls.",
                  img: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=800&q=80",
                  linkText: "Learn more",
                  linkUrl: "#"
                }
              ]}
            />
          </div>
        </section>

        {/* ── SplitFeatureShowcase ──────────────────────────────────────── */}
        <Label text="SplitFeatureShowcase" />
        <div id="splitfeature">
          <SplitFeatureShowcase
            titleHighlight="Smart Billing"
            title="Features That Scale With You"
            description="Everything you need to handle complex invoicing workflows, from GST compliance to multi-currency exports — all from a single platform."
            features={[
              {
                tag: "Billing",
                title: "GST Compliant Invoicing",
                description: "Generate fully GST-compliant sales invoices directly from your CRM with complete accuracy and zero manual effort.",
                imgSrc: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
                buttonText: "Explore Billing",
                capabilities: [
                  { number: 1, title: "HSN/SAC Code Assignment", detail: "Automatic code mapping to products." },
                  { number: 2, title: "CGST/SGST Splitting", detail: "Smart tax splitting based on state laws." }
                ]
              },
              {
                tag: "International",
                title: "Multi-Currency Export",
                description: "Create professional export invoices with automated real-time conversion rates across 150+ currencies.",
                imgSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                buttonText: "View Export Options",
                capabilities: [
                  { number: 1, title: "Automatic Exchange Rates", detail: "Updated daily via secure banking APIs." },
                  { number: 2, title: "Export Compliant Formats", detail: "Includes all strict international billing requirements." }
                ]
              },
              {
                tag: "Analytics",
                title: "Revenue Intelligence",
                description: "Understand your revenue streams with AI-powered analytics, smart forecasting, and live pipeline visibility.",
                imgSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                buttonText: "See Analytics",
                capabilities: [
                  { number: 1, title: "Predictive Forecasting", detail: "BERT-based models with 94% accuracy." },
                  { number: 2, title: "Live Pipeline View", detail: "Real-time deal stage monitoring." }
                ]
              }
            ]}
          />
        </div>

        {/* ── GlobalScrollShowcase ──────────────────────────────────────── */}
        <Label text="GlobalScrollShowcase" />
        <div id="scrollshowcase" style={{ background: "#fff" }}>
          <GlobalScrollShowcase
            brandName="The Eazy CRM"
            sections={[
              {
                title: "Complete",
                highlight: "Visibility",
                badgeText: "Unified Dashboard",
                description: "Get a 360-degree view of your entire business operations. Monitor sales, track fleet movements, and analyze revenue streams in real-time.",
                primaryActionText: "Explore Dashboard",
                primaryActionIcon: "ArrowRight",
                secondaryActionText: "View Documentation",
                mainImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                thumbnails: [
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
                  "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&q=80",
                  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
                  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&q=80",
                  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&q=80"
                ]
              },
              {
                title: "Smart",
                highlight: "Automation",
                badgeText: "AI Engine",
                description: "Eliminate manual data entry completely. Our proprietary AI engine automatically routes leads, scores proposals, and schedules follow-ups.",
                primaryActionText: "Activate Zuno AI",
                primaryActionIcon: "Bot",
                secondaryActionText: "See AI in Action",
                mainImage: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&q=80",
                thumbnails: [
                  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&q=80",
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
                  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80"
                ]
              },
              {
                title: "Bank-Grade",
                highlight: "Security",
                badgeText: "Vault Protocol",
                description: "Your business intelligence is protected by multi-layered AES-256 encryption, zero-trust network policies, and real-time biometric access logs.",
                primaryActionText: "Start Free Trial",
                primaryActionIcon: "Shield",
                secondaryActionText: "Security Details",
                mainImage: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
                thumbnails: [
                  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
                  "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&q=80",
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80"
                ]
              }
            ]}
          />
        </div>
        {/* ── FeatureTabsHorizontal ──────────────────────────────────── */}
        <Label text="FeatureTabsHorizontal" />
        <div id="featuretabshorizontal">
          <FeatureTabsHorizontal
            titleHighlight="Intuitive"
            title="Management Suite"
            description="Experience seamless transitions between our core management modules with our high-performance horizontal tab interface."
            features={[
              {
                title: "Sales Automation",
                tag: "Sales",
                bg: "bg-purple",
                desc: "Streamline your sales funnel with automated lead scoring, prospect tracking, and real-time conversion analytics.",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
                capabilities: [
                  { title: "Lead Scoring", detail: "AI-driven prioritization of your most valuable prospects." },
                  { title: "Pipeline View", detail: "Visual tracking of deal stages from discovery to close." }
                ]
              },
              {
                title: "Customer Support",
                tag: "Support",
                bg: "bg-pink",
                desc: "Deliver exceptional service with integrated ticketing, unified communication channels, and instant response templates.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                capabilities: [
                  { title: "Unified Inbox", detail: "Consolidated messages from email, chat, and social media." },
                  { title: "SLA Management", detail: "Automatic tracking of response times and resolution targets." }
                ]
              },
              {
                title: "Inventory Control",
                tag: "Operate",
                bg: "bg-green",
                desc: "Maintain perfect stock levels with real-time tracking, automated low-stock alerts, and predictive reordering.",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
                capabilities: [
                  { title: "Smart Reordering", detail: "Automated purchase orders based on AI demand forecasts." },
                  { title: "Warehouse Sync", detail: "Real-time updates across multiple locations and channels." }
                ]
              },
              {
                title: "Advanced Analytics",
                tag: "Insights",
                bg: "bg-yellow",
                desc: "Transform your business data into actionable insights with custom dashboards and automated revenue reporting.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                capabilities: [
                  { title: "Custom Dashboards", detail: "Tailored visual reports for every department's KPIs." },
                  { title: "Profitability Ratios", detail: "Instant analysis of margins across products and regions." }
                ]
              }
            ]}
          />
        </div>
        {/* ── FeatureTabsScroll ──────────────────────────────────────── */}
        <Label text="FeatureTabsScroll (Vertical Scroll → Horizontal Slide)" />
        <div id="featuretabsscroll" style={{ background: "#f8fafc" }}>
          <FeatureTabsScroll
            titleHighlight="Next-Gen"
            title="SaaS Operations"
            description="Scroll down to witness how our specialized modules synchronize to provide a world-class business management experience."
            features={[
              {
                title: "Cloud Infrastructure",
                tag: "Core",
                bg: "bg-purple",
                desc: "Enterprise-grade cloud reliability with 99.99% uptime guarantees and global edge distribution for zero latency.",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
                capabilities: [
                  { title: "Auto-Scaling", detail: "Dynamic resource allocation based on real-time traffic spikes." },
                  { title: "Edge Caching", detail: "Lightning fast content delivery via global CDN nodes." }
                ]
              },
              {
                title: "Security & Compliance",
                tag: "Trust",
                bg: "bg-pink",
                desc: "Bank-level encryption, multi-factor authentication, and automated compliance auditing to keep your data bulletproof.",
                image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
                capabilities: [
                  { title: "SOC2 Type II", detail: "Industry-standard security certification for enterprise trust." },
                  { title: "Zero Trust Arch", detail: "Granular access control and constant identity verification." }
                ]
              },
              {
                title: "Predictive AI",
                tag: "Intelligence",
                bg: "bg-green",
                desc: "Leverage machine learning to forecast demand, identify churn patterns, and automate routine operational tasks.",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
                capabilities: [
                  { title: "Anomaly Detection", detail: "Instant alerts on unusual business patterns or data shifts." },
                  { title: "Smart Routing", detail: "AI-driven task assignment to the most efficient resources." }
                ]
              },
              {
                title: "Global Connectivity",
                tag: "Connect",
                bg: "bg-yellow",
                desc: "Seamlessly integrate with 500+ third-party services and APIs to create a truly unified business ecosystem.",
                image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80",
                capabilities: [
                  { title: "API Gateway", detail: "Robust, documented endpoints for every business function." },
                  { title: "Webhooks Engine", detail: "Real-time event notifications for all external integrations." }
                ]
              }
            ]}
          />
        </div>

        {/* ── GlobalScrollShowcaseRect ──────────────────────────────────── */}
        <Label text="GlobalScrollShowcaseRect (Dashboard Preview)" />
        <div id="scrollshowcaserect" style={{ background: "#fff" }}>
          <GlobalScrollShowcaseRect
            brandName="The Eazy CRM"
            sections={[
              {
                title: "Smart Lead",
                highlight: "Management",
                badgeText: "Real-time Pipeline",
                description: "Organize, track, and nurture your leads with our intuitive dashboard. Gain instant visibility into deal stages and team performance metrics.",
                primaryActionText: "Launch Dashboard",
                primaryActionIcon: "Layout",
                secondaryActionText: "Overview Video",
                mainImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
              },
              {
                title: "Financial",
                highlight: "Intelligence",
                badgeText: "Automated Billing",
                description: "Streamline your invoicing and revenue tracking. Automated payment reminders and bank-grade security for every transaction.",
                primaryActionText: "Manage Invoices",
                primaryActionIcon: "CreditCard",
                secondaryActionText: "Audit Logs",
                mainImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80"
              },
              {
                title: "Seamless",
                highlight: "Integrations",
                badgeText: "API First",
                description: "Connect your entire tech stack seamlessly. Our platform integrates with 500+ tools to keep your data synchronized without manual effort.",
                primaryActionText: "View Integrations",
                primaryActionIcon: "Layers",
                secondaryActionText: "API Docs",
                mainImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
              }
            ]}
          />
        {/* ── FeatureSidebarScroll ───────────────────────────────────── */}
        <Label text="FeatureSidebarScroll (AI & Data Intelligence)" />
        <div id="sidebarsync" style={{ background: "#f8f9fc" }}>
          <FeatureSidebarScroll
            titleHighlight="AI & Data"
            title="Intelligence"
            description="Experience the next generation of sidebar-synchronized feature tours, designed for complex enterprise workflows."
            features={[
              {
                title: "Churn Prediction",
                iconName: "TrendingDown",
                tag: "Retention",
                description: "Identify at-risk customers before they leave with AI-powered churn prediction models analyzing 50+ engagement signals.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
                capabilities: [
                  { title: "Risk Scoring", detail: "Dynamic health scores updated every 6 hours based on platform activity." },
                  { title: "Engagement Logs", detail: "Visual timeline of every customer touchpoint and feature interaction." }
                ]
              },
              {
                title: "History Summariser",
                iconName: "BookOpen",
                tag: "Automation",
                description: "Zuno AI automatically distills thousands of communication logs into a concise, 1-paragraph summary for every account.",
                image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80",
                capabilities: [
                  { title: "Natural Language", detail: "Human-like summaries that capture sentiment and key action items." },
                  { title: "Quick Context", detail: "Save agents 15+ minutes per call with instant history indexing." }
                ]
              },
              {
                title: "Renewal Agent",
                iconName: "Bell",
                tag: "Revenue",
                description: "Smart reminder agents that trigger renewal sequences automatically based on contract expiry and usage depth.",
                image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&q=80",
                capabilities: [
                  { title: "Auto-Alerts", detail: "Multi-channel notifications via WhatsApp, Email, and Slack." },
                  { title: "Pacing Alerts", detail: "Flag if account growth is slower than previous quarters." }
                ]
              },
              {
                title: "Feedback Analyser",
                iconName: "MessageSquare",
                tag: "Sentiment",
                description: "Real-time sentiment analysis of NPS surveys, support tickets, and sales calls to pinpoint product gaps.",
                image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80",
                capabilities: [
                  { title: "Emotional AI", detail: "Classify tone as Frustrated, Satisfied, or Neutral automatically." },
                  { title: "Tag Cloud", detail: "Visual highlights of recurring keywords across all feedback sources." }
                ]
              },
              {
                title: "AI Talk Tracks",
                iconName: "Mic",
                tag: "Enablement",
                description: "Generate dynamic call scripts based on real-time competitor mentions and customer objections during live demos.",
                image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1000&q=80",
                capabilities: [
                  { title: "Battlecards", detail: "Instant pop-ups with competitive advantages during sales calls." },
                  { title: "Objection Handling", detail: "Pre-written responses for 99+ common customer concerns." }
                ]
              },
              {
                title: "AI CSM Engine",
                iconName: "Cpu",
                tag: "Scale",
                description: "Automate routine Customer Success tasks, allowing your team to manage 10x more accounts without hiring.",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&q=80",
                capabilities: [
                  { title: "Health Monitoring", detail: "Automated intervention when account health starts to slide." },
                  { title: "Expansion Sync", detail: "Identify upsell opportunities based on seat and feature usage." }
                ]
              }
            ]}
          />
        </div>

        {/* ── FeatureSidebarScrollV ─────────────────────────────── */}
        <Label text="FeatureSidebarScrollV (Vertical Slide Variant)" />
        <div id="sidebarsyncv" style={{ background: "#ffffff" }}>
          <FeatureSidebarScrollV
            titleHighlight="Vertical"
            title="Feature Showcase"
            description="Same sidebar-left layout as SidebarSync — but feature slides now transition vertically as you scroll down."
            features={[
              {
                title: "Churn Prediction",
                iconName: "TrendingDown",
                tag: "Retention",
                desc: "Identify at-risk customers before they leave with AI-powered models analyzing 50+ engagement signals.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
                capabilities: [
                  { title: "Risk Scoring", detail: "Dynamic health scores updated every 6 hours based on activity." },
                  { title: "Engagement Logs", detail: "Visual timeline of every customer touchpoint." }
                ]
              },
              {
                title: "History Summariser",
                iconName: "BookOpen",
                tag: "Automation",
                bg: "bg-purple",
                desc: "Zuno AI distills thousands of communication logs into a concise 1-paragraph summary for every account.",
                image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80",
                capabilities: [
                  { title: "Natural Language", detail: "Human-like summaries that capture sentiment and key items." },
                  { title: "Quick Context", detail: "Save agents 15+ minutes per call with instant indexing." }
                ]
              },
              {
                title: "Renewal Agent",
                iconName: "Bell",
                tag: "Revenue",
                bg: "bg-green",
                desc: "Smart reminder agents that trigger renewal sequences automatically based on contract expiry and usage depth.",
                image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&q=80",
                capabilities: [
                  { title: "Auto-Alerts", detail: "Multi-channel notifications via WhatsApp, Email, and Slack." },
                  { title: "Pacing Alerts", detail: "Flag if account growth is slower than prior quarters." }
                ]
              },
              {
                title: "Feedback Analyser",
                iconName: "MessageSquare",
                tag: "Sentiment",
                bg: "bg-yellow",
                desc: "Real-time sentiment analysis of NPS surveys, support tickets, and sales calls to pinpoint product gaps.",
                image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80",
                capabilities: [
                  { title: "Emotional AI", detail: "Classify tone as Frustrated, Satisfied, or Neutral." },
                  { title: "Tag Cloud", detail: "Visual highlights of recurring keywords across feedback." }
                ]
              },
              {
                title: "AI Talk Tracks",
                iconName: "Mic",
                tag: "Enablement",
                bg: "bg-pink",
                desc: "Generate dynamic call scripts based on real-time competitor mentions and customer objections.",
                image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1000&q=80",
                capabilities: [
                  { title: "Battlecards", detail: "Instant pop-ups with competitive advantages during calls." },
                  { title: "Objection Handling", detail: "Pre-written responses for 99+ common concerns." }
                ]
              },
              {
                title: "AI CSM Engine",
                iconName: "Cpu",
                tag: "Scale",
                desc: "Automate routine Customer Success tasks, allowing your team to manage 10x more accounts without hiring.",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&q=80",
                capabilities: [
                  { title: "Health Monitoring", detail: "Automated intervention when account health slides." },
                  { title: "Expansion Sync", detail: "Identify upsell opportunities based on feature usage." }
                ]
              }
            ]}
          />
        </div>

        {/* ── GlobalCta ────────────────────────────────────── */}
        <Label text="GlobalCta — variant=light (with stats)" />
        <div id="globalcta">
          <GlobalCta
            variant="light"
            badge="New Feature"
            badgeIcon="Sparkles"
            title="Stop Doing Manually What a"
            titleHighlight="Machine Can Do"
            highlightAfter={true}
            description="The Eazy CRM's automation engine handles your repetitive work so your team can focus on closing revenue and building relationships."
            primaryText="Start Free Trial"
            primaryHref="#"
            primaryIcon="Zap"
            secondaryText="See a Live Demo"
            secondaryHref="#"
            secondaryIcon="Play"
            stats={[
              { value: "10,000+", label: "Active Users" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "3×", label: "Faster Sales Cycle" },
            ]}
          />
        </div>

        <Label text="GlobalCta — variant=dark" />
        <GlobalCta
          variant="dark"
          badge="Enterprise Plan"
          badgeIcon="Shield"
          title="Scale Your Business"
          titleHighlight="Without Limits"
          highlightAfter={true}
          description="From 5-person startups to 500-person sales organizations, The Eazy CRM grows with you. No extra configuration required."
          primaryText="Get Enterprise Quote"
          primaryHref="#"
          primaryIcon="ArrowRight"
          secondaryText="Contact Sales"
          secondaryHref="#"
          secondaryIcon="Phone"
        />

        <Label text="GlobalCta — variant=gradient" />
        <GlobalCta
          variant="gradient"
          badge="Limited Offer"
          badgeIcon="Star"
          title="Deploy Your First"
          titleHighlight="Automation"
          highlightAfter={true}
          description="Get up and running in under 5 minutes. No credit card required — just powerful, intelligent automation ready to work for you immediately."
          primaryText="Launch Now — It&apos;s Free"
          primaryHref="#"
          primaryIcon="Rocket"
          secondaryText="Watch Walkthrough"
          secondaryHref="#"
          secondaryIcon="Video"
        />

        <Label text="GlobalCta — variant=glass, align=left" />
        <GlobalCta
          variant="glass"
          align="left"
          title="Ready to Transform Your"
          titleHighlight="Sales Process?"
          highlightAfter={true}
          description="Join thousands of teams who use The Eazy CRM to close more deals, manage leads intelligently, and automate repetitive work."
          primaryText="Request a Demo"
          primaryHref="#"
          primaryIcon="Calendar"
          secondaryText="See Pricing"
          secondaryHref="#"
          secondaryIcon="CreditCard"
          stats={[
            { value: "500+", label: "Integrations" },
            { value: "24/7", label: "Support" },
          ]}
        />

        <Footer1 />
      </div>
    </div>
    </>
  );
}
