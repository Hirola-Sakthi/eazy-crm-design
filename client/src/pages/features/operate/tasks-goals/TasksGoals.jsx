import React from "react";
import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";

import TasksHero from "./components/TasksHero";
import SplitFeatureShowcase from "@/components/global/SplitFeatureShowcase";
import GlobalScrollShowcaseRect from "@/components/global/GlobalScrollShowcaseRect";
import TasksFaq from "./components/TasksFaq";
import TasksCta from "./components/TasksCta";
import VideoComponent from "@/components/homes/home-6/VideoComponent";

const metadata = {
    title: "CRM Tasks & Goals Software India | The Eazy CRM",
    description: "Assign tasks, set sales goals, and track daily team productivity with The Eazy CRM's native Tasks & Goals module.",
};

export default function TasksGoals() {
    return (
        <>
            <MetaComponent meta={metadata} />
            <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
                <Header4 />
                <div id="wrapper" className="wrap">
                    <TasksHero />
                    {/* Section Header: Task Management */}
                    <div className="container" style={{ textAlign: "center", marginBottom: "48px", marginTop: "80px" }}>
                        <h2 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 900, color: "#0f172a", marginBottom: "16px" }}>
                            Seamless <span className="d-inline-flex px-2 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                                Task Management
                            </span>
                        </h2>
                        <p style={{ fontSize: "18px", color: "#475569", maxWidth: "700px", margin: "0 auto" }}>
                            Drive immediate action by assigning and tracking contextual responsibilities directly from the CRM.
                        </p>
                    </div>

                    {/* Feature 1: Task Management — Upgraded to GlobalScrollShowcaseRect */}
                    <GlobalScrollShowcaseRect
                        brandName="Tasks & Goals"
                        sections={[
                            {
                                title: "Dynamic Task",
                                highlight: "Assignments",
                                badgeText: "Workload Distribution",
                                description: "Easily distribute workloads to individuals or entire teams with real-time capacity tracking.",
                                mainImage: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=1000&q=80",
                                primaryActionText: "Assign Team",
                                primaryActionIcon: "Users",
                                secondaryActionText: "View Capacity"
                            },
                            {
                                title: "Automated",
                                highlight: "Due Dates",
                                badgeText: "Deadline Intelligence",
                                description: "Smart alert schedules and recurring reminders prevent high-priority items from ever slipping through the cracks.",
                                mainImage: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&q=80",
                                primaryActionText: "Set Reminder",
                                primaryActionIcon: "Bell",
                                secondaryActionText: "Manage Schedule"
                            },
                            {
                                title: "Instant",
                                highlight: "Priority Flags",
                                badgeText: "Focus Allocation",
                                description: "Visually sort high-impact engineering and sales tasks from routine maintenance with dynamic priority intelligence.",
                                mainImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80",
                                primaryActionText: "Sort Pipeline",
                                primaryActionIcon: "Filter",
                                secondaryActionText: "Priority Logic"
                            },
                            {
                                title: "Complex",
                                highlight: "Sub-tasks",
                                badgeText: "Process Breakdown",
                                description: "Break massively complicated enterprise jobs into manageable, bite-sized workflows with parent-child task linking.",
                                mainImage: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1000&q=80",
                                primaryActionText: "Expand Process",
                                primaryActionIcon: "Maximize2",
                                secondaryActionText: "View Hierarchy"
                            },
                            {
                                title: "Interactive",
                                highlight: "Kanban Views",
                                badgeText: "Visual Pipeline",
                                description: "Drag and drop workloads across fully customizable boards to track task status from 'Backlog' to 'Done'.",
                                mainImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1000&q=80",
                                primaryActionText: "Open Board",
                                primaryActionIcon: "Layout",
                                secondaryActionText: "Configure Lanes"
                            },
                            {
                                title: "Native",
                                highlight: "CRM Linking",
                                badgeText: "Unified Ecosystem",
                                description: "Associate tasks directly with leads, active deals, and accounts to maintain full contextual visibility.",
                                mainImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80",
                                primaryActionText: "Link Account",
                                primaryActionIcon: "Link",
                                secondaryActionText: "Context History"
                            }
                        ]}
                    />

                    {/* Feature 2: Sales Goal Tracking — Upgraded to SplitFeatureShowcase */}
                    <SplitFeatureShowcase
                        titleHighlight="Sales Goal"
                        title="Advanced Tracking"
                        description="Lock in quota projections with real-time analytics monitoring exactly where your deals stand."
                        features={[
                            {
                                title: "Revenue Targets",
                                description: "Fix numeric pipelines your team is responsible for closing with precision accuracy.",
                                imgSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
                                tag: "Targets"
                            },
                            {
                                title: "Custom Intervals",
                                description: "Map goals to specific daily, weekly, quarterly, or yearly structures tailored to your growth cycle.",
                                imgSrc: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=800&q=80",
                                tag: "Flexibility"
                            },
                            {
                                title: "Real-Time Progress",
                                description: "Immediate visual gratification as deals transition towards 'Won' status in your animated pipelines.",
                                imgSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                                tag: "Live Stats"
                            },
                            {
                                title: "Team Leaderboards",
                                description: "Foster healthy internal competition by showcasing top performing reps and high-impact contributors.",
                                imgSrc: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&q=80",
                                tag: "Motivation"
                            },
                            {
                                title: "Goal Forecasting",
                                description: "AI-based pacing analysis predicting your end-of-quarter trajectory based on active deal velocity.",
                                imgSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                                tag: "AI Prediction"
                            },
                            {
                                title: "Historical Performance",
                                description: "Look back on prior successful cycles to inform forward growth strategies and identify seasonal trends.",
                                imgSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                                tag: "Archive Insights"
                            }
                        ]}
                    />

                    <TasksFaq />
                    <VideoComponent />
                    <TasksCta />
                </div>
                <Footer1 />
            </div>
        </>
    );
}
