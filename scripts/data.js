/* ==========================================================================
   CodeCraftersIndia — Structured Domain & Catalog Data
   ========================================================================== */

(function (CCI) {
  "use strict";

  CCI.DATA = {
    lanSamples: [
      {
        sampleId: "SMP-26041",
        patientLabel: "CBC 5-Part • OPD Desk 01",
        analyzer: "Hematology 5-Part",
        params: [
          { name: "WBC", val: "12.8", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
          { name: "RBC", val: "4.62", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "10.4", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
          { name: "PLT", val: "248", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "76.2", unit: "fL", ref: "80.0 - 100.0", flag: "LOW" }
        ],
        frames: [
          "H|\\^&|||Mindray^BC5000^LAN|||P|1",
          "P|1||SMP-26041||OPD_01",
          "R|1|^^^WBC|12.8|10^3/uL||H||F"
        ]
      },
      {
        sampleId: "SMP-26042",
        patientLabel: "CBC + Platelets • Ward B",
        analyzer: "Hematology 5-Part",
        params: [
          { name: "WBC", val: "6.4", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
          { name: "RBC", val: "5.14", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "14.6", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
          { name: "PLT", val: "92", unit: "10^3/uL", ref: "150 - 450", flag: "LOW" },
          { name: "MCV", val: "86.5", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Erba^H360^LAN|||P|1",
          "P|1||SMP-26042||WARD_B",
          "R|4|^^^PLT|92|10^3/uL||L||F"
        ]
      },
      {
        sampleId: "SMP-26043",
        patientLabel: "Pre-Op CBC • Collection Center",
        analyzer: "Biochem + CBC Bridge",
        params: [
          { name: "WBC", val: "7.9", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
          { name: "RBC", val: "4.88", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
          { name: "HGB", val: "13.8", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
          { name: "PLT", val: "312", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "88.0", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Sysmex^XP100^LAN|||P|1",
          "P|1||SMP-26043||COLLECTION",
          "R|2|^^^HGB|13.8|g/dL||N||F"
        ]
      },
      {
        sampleId: "SMP-26044",
        patientLabel: "Fever Profile • ICU Bed 04",
        analyzer: "Hematology 5-Part",
        params: [
          { name: "WBC", val: "16.4", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
          { name: "RBC", val: "4.31", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "LOW" },
          { name: "HGB", val: "11.9", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
          { name: "PLT", val: "178", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
          { name: "MCV", val: "84.1", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
        ],
        frames: [
          "H|\\^&|||Mindray^BC5000^LAN|||P|1",
          "P|1||SMP-26044||ICU_04",
          "R|1|^^^WBC|16.4|10^3/uL||H||F"
        ]
      }
    ],

    rkModules: {
      lan: {
        code: "Module 01 // ASTM Listener",
        badge: "Zero Manual Typing",
        desc: "Listens directly on your local subnet for analyzer output packets (Mindray, Erba, Sysmex, Horiba compatible protocols) and maps every CBC or biochemistry parameter into the patient sample record automatically.",
        specs: [
          ["Protocol", "ASTM E1381 / E1394 • HL7 over TCP/IP"],
          ["Capture Latency", "< 1 second on machine print/send"],
          ["Internet Needed", "None (100% Local LAN)"]
        ]
      },
      network: {
        code: "Module 02 // Dual Desktop + LAN Web",
        badge: "Multi-Desk Sync",
        desc: "Run the core desktop software on your main lab computer while reception, billing desks, and doctors open live test status from any browser or phone connected to your local Wi-Fi.",
        specs: [
          ["Host Mode", "Main Lab PC (Windows Desktop)"],
          ["Client Access", "Any PC, Tablet, or Phone via Local IP"],
          ["Concurrent Desks", "Reception, Billing, Pathologist & Owner"]
        ]
      },
      reports: {
        code: "Module 03 // Automated Dispatch",
        badge: "1-Click Delivery",
        desc: "Generates clean, letterhead-ready PDF diagnostic reports with highlighted abnormal flags, then sends directly to patients and referring doctors over WhatsApp and Email.",
        specs: [
          ["Flagging", "Automatic High / Low reference alerts"],
          ["Delivery Channels", "1-Click WhatsApp & Email PDF"],
          ["Print Support", "Laser A4, Letterhead & Custom Margins"]
        ]
      }
    },

    secondaryProducts: [
      {
        badge: "Retail & Distribution",
        meta: "Android • Offline-First",
        title: "e-Billing & POS Suite",
        lead: "High-speed billing, stock control, and customer credit management built for Indian shopkeepers, pharmacies, and wholesale distributors.",
        features: [
          "Fast GST-ready invoicing (thermal & A4 print formats)",
          "Real-time inventory tracking with low-stock & expiry alerts",
          "Customer udhaar / ledger tracking with instant balance summaries"
        ],
        primaryAction: {
          label: "Get on Google Play",
          href: "https://play.google.com/store/apps/details?id=com.codecraftersindia.ebilling",
          external: true,
          playIcon: true
        },
        secondaryAction: {
          label: "Request POS Demo",
          href: "#contact",
          preset: "Billing & POS"
        }
      },
      {
        badge: "Bespoke Engineering",
        meta: "Python / FastAPI",
        title: "Custom AI & Workflow Automation",
        lead: "Tailored desktop and local-server software engineered around your existing spreadsheets, hardware, and daily operational bottlenecks.",
        features: [
          "Tailored Python / FastAPI desktop tools & local dashboards",
          "Automated WhatsApp & CRM lead follow-up pipelines",
          "Clean legacy database migration from old Access, Excel, or FoxPro systems"
        ],
        secondaryAction: {
          label: "Discuss Custom Build",
          href: "#contact",
          preset: "Custom Desktop/Web App"
        }
      }
    ],

    comparison: {
      old: {
        tag: "Before",
        title: "Old Legacy Software",
        subtitle: "Manual transcription and isolated single-computer workflows.",
        items: [
          ["Manual photo-taking of analyzer screens", "Technicians snap phone photos or print thermal slips just to copy readings."],
          ["Typing 20+ parameters by hand", "Every CBC or biochemistry report consumes minutes of repetitive manual entry."],
          ["High human error risk", "Decimal shifts and swapped patient digits lead to costly re-checks and delays."],
          ["Single-PC lock-in", "Reception and billing staff cannot view or print reports without walking to the lab PC."]
        ]
      },
      modern: {
        tag: "After",
        title: "CodeCraftersIndia Solution",
        subtitle: "Automated ASTM/TCP-IP capture across your entire local lab network.",
        items: [
          ["Direct live LAN capture in seconds", "Results stream straight from the analyzer Ethernet port into RK LabCore automatically."],
          ["Zero transcription errors", "Exact machine values and units land cleanly with automatic abnormal range flags."],
          ["Instant multi-desk browser access on local network", "Approve on the main workstation, print at reception, or verify from the owner's phone on Wi-Fi."],
          ["Works 100% without internet", "Zero broadband outages, zero cloud lag—your lab keeps running through any ISP downtime."]
        ]
      }
    },

    architecturePillars: [
      {
        icon: "server",
        title: "On-Premise Data Ownership",
        desc: "Patient records, GST invoices, and inventory ledgers stay securely on your own computer—never trapped behind recurring cloud renewals."
      },
      {
        icon: "network",
        title: "Zero-Lag LAN Synchronization",
        desc: "Connect reception, sample collection, doctor review, and billing desks across your local router or Wi-Fi at sub-second speed."
      },
      {
        icon: "code",
        title: "Hardware & Legacy Bridges",
        desc: "From ASTM/HL7 lab analyzers and thermal barcode printers to migrating old Excel, Access, or FoxPro records cleanly."
      },
      {
        icon: "message",
        title: "Automated Patient & Client Dispatch",
        desc: "Generate structured PDFs with abnormal reference highlights and send via WhatsApp or Email in a single click."
      }
    ],

    openSourceProjects: [
      {
        badge: "Open Source • Audio / Media Utility",
        icon: "audio",
        title: "Soniq Max",
        desc: "High-clarity desktop audio enhancement and sound control utility engineered for crisp playback, custom EQ tuning, and lightweight system performance.",
        tags: ["Custom EQ Profiles", "Low-Overhead Playback", "Desktop Utility"],
        repoUrl: "https://github.com/Rajkumsr/Soniq-Max",
        releasesUrl: "https://github.com/Rajkumsr/Soniq-Max/releases"
      },
      {
        badge: "Open Source • Windows System Utility",
        icon: "cpu",
        title: "WindowsOptimizer",
        desc: "Lightweight Windows performance tuning and cleanup utility designed to declutter background bloat, optimize startup services, and keep lab and office PCs running smoothly.",
        tags: ["Startup Service Control", "Bloat Cleanup", "Lab & Office PC Ready"],
        repoUrl: "https://github.com/Rajkumsr/WindowsOptimizationSoftware",
        releasesUrl: "https://github.com/Rajkumsr/WindowsOptimizationSoftware/releases"
      }
    ],

    processSteps: [
      {
        num: "01",
        tag: "Discovery",
        title: "Live Demo & Workflow Audit",
        desc: "See live machine capture and workflow automation tailored to your exact setup, analyzer models, and billing structure."
      },
      {
        num: "02",
        tag: "Deployment",
        title: "Seamless Migration & Setup",
        desc: "We migrate your old test/billing records cleanly with zero downtime and configure local LAN access across all desks."
      },
      {
        num: "03",
        tag: "Enablement",
        title: "Training & Local Support",
        desc: "Fast onboarding for your staff with direct developer support—remote or on-site across Maharashtra."
      }
    ]
  };
})((window.CCI = window.CCI || {}));
