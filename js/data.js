/* ==========================================================================
   Portfolio Project Data — Jay Vincent G. Motol
   PERSONALIZE: Update project descriptions, metrics, and email below.
   ========================================================================== */

(function (global) {
  "use strict";

  global.PORTFOLIO_DATA = {
    email: "jayvincentmotol5@gmail.com",
    projects: {
      meridian: {
        kicker: "01 · Design System · Works as: Frontend",
        title: "Meridian UI",
        subtitle:
          "Modular component system and design token architecture crafted for speed, visual consistency, and WCAG accessibility.",
        image: "assets/project-meridian.jpg",
        imageAlt:
          "Meridian UI flat-lay showing typography specimens, color swatch tokens, and interactive component states",
        metrics: [
          { label: "Role", value: "Frontend Lead" },
          { label: "Performance", value: "99 Lighthouse" },
          { label: "Bundle Impact", value: "-42% CSS" }
        ],
        sections: [
          {
            heading: "Overview & Challenge",
            paragraphs: [
              "Built a unified UI component library and token pipeline to eliminate duplicated styles and inconsistent keyboard navigation across multiple web apps."
            ]
          },
          {
            heading: "Implementation Highlights",
            paragraphs: [
              "Structured clean CSS custom properties, native <dialog> and popover patterns, and responsive container queries so every component adapts seamlessly across desktop and mobile."
            ]
          }
        ],
        tags: ["HTML / CSS", "TypeScript", "Design Tokens", "Accessibility"],
        ctaLabel: "Inquire about UI systems",
        ctaHref: "#contact"
      },
      pulse: {
        kicker: "02 · Analytics Platform · Works as: Full Stack",
        title: "Pulse Studio",
        subtitle:
          "Real-time telemetry dashboard streaming live throughput, latency histograms, and request traces with smooth 60fps updates.",
        image: "assets/project-pulse.jpg",
        imageAlt:
          "Pulse Studio dark analytics dashboard with throughput sparklines, latency distribution, and trace spans",
        metrics: [
          { label: "Role", value: "Full Stack" },
          { label: "Frame Budget", value: "60fps locked" },
          { label: "API Latency", value: "124 ms p95" }
        ],
        sections: [
          {
            heading: "Overview & Challenge",
            paragraphs: [
              "Engineered an interactive performance monitoring dashboard capable of rendering live throughput and request waterfall traces without blocking the main browser thread."
            ]
          },
          {
            heading: "Implementation Highlights",
            paragraphs: [
              "Paired a lightweight Node/WebSocket ingestion backend with hardware-accelerated Canvas & SVG visualizations and responsive dark-surface theming."
            ]
          }
        ],
        tags: ["JavaScript", "WebSockets", "Node.js", "Data Viz"],
        ctaLabel: "Discuss full-stack builds",
        ctaHref: "#contact"
      },
      verge: {
        kicker: "03 · Interactive Workspace · Works as: Frontend",
        title: "Verge Canvas",
        subtitle:
          "Collaborative node-based architecture board featuring smooth bezier connectors, real-time cursors, and local-first persistence.",
        image: "assets/project-verge.jpg",
        imageAlt:
          "Verge Canvas interactive workspace showing connected architecture nodes and multiplayer cursors",
        metrics: [
          { label: "Role", value: "Frontend" },
          { label: "Interaction", value: "< 16 ms frame" },
          { label: "Offline Mode", value: "IndexedDB Sync" }
        ],
        sections: [
          {
            heading: "Overview & Challenge",
            paragraphs: [
              "Designed an infinite spatial canvas where developers can map out system flows, drag connected nodes smoothly, and collaborate live."
            ]
          },
          {
            heading: "Implementation Highlights",
            paragraphs: [
              "Implemented smooth bezier path updates, keyboard navigation between connected nodes, and local IndexedDB state saving for zero data loss."
            ]
          }
        ],
        tags: ["SVG Engine", "TypeScript", "IndexedDB", "UI/UX"],
        ctaLabel: "Collaborate on a web app",
        ctaHref: "#contact"
      },
      harbor: {
        kicker: "04 · Web Platform · Works as: Full Stack",
        title: "Harbor Cloud",
        subtitle:
          "Deployment CLI workflow and live edge status portal built for fast preview releases and real-time regional latency checks.",
        image: "assets/project-harbor.jpg",
        imageAlt:
          "Harbor Cloud terminal CLI and edge deployment status card showing live regional health",
        metrics: [
          { label: "Role", value: "Full Stack" },
          { label: "Median Deploy", value: "38 seconds" },
          { label: "Edge Latency", value: "14–19 ms" }
        ],
        sections: [
          {
            heading: "Overview & Challenge",
            paragraphs: [
              "Created a developer-friendly deployment dashboard and CLI output flow that surfaces live build stages and edge node latency at a glance."
            ]
          },
          {
            heading: "Implementation Highlights",
            paragraphs: [
              "Built streaming Server-Sent Event logs, clean REST endpoints, and crisp dark status cards focused on zero-clutter readability."
            ]
          }
        ],
        tags: ["Node.js", "REST APIs", "PostgreSQL", "CLI UX"],
        ctaLabel: "Start a project",
        ctaHref: "#contact"
      }
    }
  };
})(window);
