// ═══════════════════════════════════════════════════
//  TOOLS DATA  —  edit this file to update the matrix
// ═══════════════════════════════════════════════════
// privacy.training fields:
//   optOut: "yes" = off by default / opt-out available
//           "no"  = always trains, no opt-out
//           "local" = runs locally, no data sent at all
//           "unknown" = not publicly documented
//   description: plain English summary
//   settingPath: where to find the opt-out setting (or null)
//   verifyUrl: link to verify / official docs (or null)

const TOOLS = [

  // ─── GROUP: ANALYSIS / SIMULATION ─────────────────
  {
    id: "autodesk-forma",
    name: "Autodesk Forma",
    url: "https://www.autodesk.com/products/forma/overview",
    screenshot: "autodesk-forma.png",
    group: "analysis",
    aiTech: "Machine Learning + Generative AI",
    aiBehavior: "multi",
    aiBehaviorLabel: "Predictive + Generative",
    projectPhase: "Pre-Design → Schematic Design",
    expertise: "beginner",
    expertiseLabel: "Beginner – Intermediate",
    costTier: "paid",
    costLabel: "Paid — AEC Collection",
    integration: "Rhino, Revit, Web",
    privacy: {
      status: "check",
      training: {
        optOut: "unknown",
        description: "Autodesk publishes AI Transparency Cards per feature but training opt-out for Forma specifically is not clearly documented. The Autodesk Community forum reports circular answers from support. You own your content per their ToS.",
        settingPath: null,
        verifyUrl: "https://www.autodesk.com/trust/trusted-ai/ai-transparency-cards"
      },
      bullets: [
        "🛡️ SOC 2 Type II certified",
        "📋 CCPA compliant (CA, TX, VA, CO state rights)",
        "🔒 Data encrypted in transit + at rest (AES-256)",
        "📄 You own your content per Autodesk ToS",
        "🌐 Data stored on Autodesk cloud (US & global regions)"
      ],
      policyUrl: "https://www.autodesk.com/trust/privacy"
    },
    benefits: ["⚡ Efficiency", "🔬 Analysis", "🌿 Sustainability"],
    aiAssistant: {
      has: true,
      name: "Autodesk Assistant",
      description: "Full agentic AI — natural language queries across project data, automates tasks, surfaces insights from RFIs/issues/specs. Out of beta 2025.",
      url: "https://www.autodesk.com/blogs/construction/meet-autodesk-assistant-ai-native-intelligence-in-forma/"
    },
    useCase: {
      body: "Compare performance for early massing studies. <a href=\"https://www.youtube.com/watch?v=pvKDadIUCEE\" target=\"_blank\" rel=\"noopener\">▶ Watch example ↗</a><br><br>Reduce embodied carbon during Schematic Design. <a href=\"https://blogs.autodesk.com/forma/2025/08/22/stantec-forma-case-study-how-to-reduce-embodied-carbon/\" target=\"_blank\" rel=\"noopener\">📄 Stantec case study ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Autodesk Trust Center + AI Transparency Cards", url: "https://www.autodesk.com/trust/trusted-ai/ai-transparency-cards" }
  },

  {
    id: "infrared-city",
    name: "infrared.city",
    url: "https://infrared.city",
    screenshot: "infrared-city.png",
    group: "analysis",
    aiTech: "Machine Learning (trained on 500K+ simulations)",
    aiBehavior: "predictive",
    aiBehaviorLabel: "Predictive",
    projectPhase: "Schematic Design",
    expertise: "beginner",
    expertiseLabel: "Beginner",
    costTier: "freemium",
    costLabel: "Freemium — ~€50/mo",
    integration: "Rhino, Revit, SketchUp, Web",
    privacy: {
      status: "check",
      training: {
        optOut: "unknown",
        description: "No public documentation found on whether uploaded geometry or simulation results are used for model training. The AI model was pre-trained on 500K+ simulations — unclear if user submissions add to this pool.",
        settingPath: null,
        verifyUrl: "https://infrared.city/privacy-policy/"
      },
      bullets: [
        "🔍 No SOC 2 certification found",
        "🌐 Geometry uploaded to EU-based servers for simulation",
        "⚠️ Verify data handling before uploading sensitive project files",
        "📄 Privacy policy exists — contact vendor for training data specifics"
      ],
      policyUrl: "https://infrared.city/privacy-policy/"
    },
    benefits: ["🔬 Analysis", "🌿 Sustainability", "⚡ Efficiency"],
    aiAssistant: {
      has: true,
      name: "infrared.city AI Assistant",
      description: "Conversational AI interprets simulation results and answers project questions in plain language (e.g. 'How can I improve daylight on the lower floors?'). Suggests actionable design changes.",
      url: "https://infrared.city/ai-assistant/"
    },
    useCase: {
      body: "Evaluate pedestrian wind comfort across a site to test the effectiveness of proposed design interventions. <a href=\"https://infrared.city/case-studies/pedestrian-wind-comfort-impact-study/\" target=\"_blank\" rel=\"noopener\">📄 Wind comfort study ↗</a><br><br>Quantify microclimate improvements from sustainability-focused design decisions throughout the design process. <a href=\"https://infrared.city/case-studies/svn-architects/\" target=\"_blank\" rel=\"noopener\">📄 SVN Architects case study ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "infrared.city privacy policy", url: "https://infrared.city/privacy-policy/" }
  },

  {
    id: "cove-tool",
    name: "Cove.tool",
    url: "https://www.cove.tool",
    screenshot: "cove-tool.png",
    group: "analysis",
    aiTech: "Machine Learning — energy optimization",
    aiBehavior: "predictive",
    aiBehaviorLabel: "Predictive",
    projectPhase: "Schematic Design → Design Development",
    expertise: "intermediate",
    expertiseLabel: "Intermediate",
    costTier: "paid",
    costLabel: "Paid — ~$2,400/yr",
    integration: "Revit, Rhino, SketchUp, Web",
    privacy: {
      status: "ok",
      training: {
        optOut: "yes",
        description: "Explicitly states: 'Customer data will NEVER be used to train, fine-tune, or develop AI systems without the customer's explicit written consent.' No opt-in is the default — your project data is safe.",
        settingPath: "Default — no action needed. Training requires explicit written consent from you.",
        verifyUrl: "https://cove.tool/trust-center/"
      },
      bullets: [
        "🛡️ SOC 2 Type II certified",
        "📋 CCPA compliant",
        "🔒 Each client's data encrypted and siloed — no cross-company sharing",
        "🏢 US-based company (Atlanta, GA)"
      ],
      policyUrl: "https://www.cove.tool/privacy-policy"
    },
    benefits: ["🔬 Analysis", "🌿 Sustainability", "⚡ Efficiency"],
    aiAssistant: {
      has: true,
      name: "project.assist",
      description: "AI-powered virtual sustainability consultant built into analysis.tool (launched Feb 2024). Upload a model, receive expert energy modeling, carbon analysis, and LEED reporting on demand.",
      url: "https://www.businesswire.com/news/home/20240201376406/en/cove.tool-Expands-Industry-Leading-Analysis-Engine-to-Include-project.assist"
    },
    useCase: {
      body: "Material optimization based on cost and energy efficiency. <a href=\"https://youtu.be/3JUlez-Ryj4?si=Z9LsorhW7rvL8gQ5&t=2892\" target=\"_blank\" rel=\"noopener\">▶ Watch example ↗</a><br><br>Assess design for quality views. <a href=\"https://youtu.be/3JUlez-Ryj4?si=-YxBKYKp19KgL2ER&t=1978\" target=\"_blank\" rel=\"noopener\">▶ Watch example ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Cove.tool Trust Center", url: "https://cove.tool/trust-center/" }
  },

  {
    id: "enscape-impact",
    name: "Enscape Impact",
    url: "https://enscape3d.com/product/impact/",
    screenshot: "enscape-impact.png",
    group: "analysis",
    aiTech: "Machine Learning — real-time sustainability metrics",
    aiBehavior: "predictive",
    aiBehaviorLabel: "Predictive",
    projectPhase: "Design Development",
    expertise: "beginner",
    expertiseLabel: "Beginner",
    costTier: "paid",
    costLabel: "Paid — ~$65/mo (with Enscape)",
    integration: "Revit, SketchUp, Rhino, ArchiCAD",
    privacy: {
      status: "ok",
      training: {
        optOut: "local",
        description: "Renders and sustainability calculations are processed locally on your machine. Your 3D scene geometry is never uploaded to cloud servers — so there's nothing to train on.",
        settingPath: "N/A — local processing only. No cloud upload occurs.",
        verifyUrl: "https://enscape3d.com/privacy/"
      },
      bullets: [
        "💻 All rendering + analysis runs on your local machine",
        "🔒 No geometry or project data sent to external servers",
        "✅ Safe for all confidential + client projects",
        "🌐 Owned by Chaos Group (US operations)"
      ],
      policyUrl: "https://enscape3d.com/privacy-policy/"
    },
    benefits: ["🔬 Analysis", "🎨 Visualization", "🌿 Sustainability"],
    aiAssistant: {
      has: false,
      name: null,
      description: "No in-app AI assistant. Real-time sustainability metrics display inside the Enscape visualization environment — no natural language interface.",
      url: null
    },
    useCase: {
      body: "Identify problem areas in design with regard to energy use and thermal comfort. <a href=\"https://youtu.be/K0j2_HyFHOE?si=B9aZFGFASFtEPf_w\" target=\"_blank\" rel=\"noopener\">▶ Watch example ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Enscape Privacy Policy", url: "https://enscape3d.com/privacy/" }
  },

  // ─── GROUP: CARBON + MATERIALS ─────────────────────
  {
    id: "oneclick-lca",
    name: "OneClick LCA",
    url: "https://www.oneclicklca.com",
    screenshot: "oneclick-lca.png",
    group: "carbon",
    aiTech: "Machine Learning — automated LCA + carbon benchmarking",
    aiBehavior: "predictive",
    aiBehaviorLabel: "Predictive",
    projectPhase: "Design Development → Construction Documents",
    expertise: "intermediate",
    expertiseLabel: "Intermediate",
    costTier: "paid",
    costLabel: "Paid — ~$1,500/yr",
    integration: "Revit, Grasshopper, IFC, ArchiCAD",
    privacy: {
      status: "ok",
      training: {
        optOut: "yes",
        description: "AI mapping and chat features are trained on publicly available LCA data only — not on customer project data. Your building models and material inputs are NOT used to train their AI models.",
        settingPath: "Default — no action needed. AI is trained only on public LCA databases, not your projects.",
        verifyUrl: "https://help.oneclicklca.com/en/articles/394768-artificial-intelligence-ai-implementation-in-one-click-lca-faqs"
      },
      bullets: [
        "🏆 ISO 27001 certified (international security standard)",
        "🔒 Project data not used to train AI — only public LCA datasets used",
        "🌐 EU-based servers — verify data residency if required by your firm",
        "📄 Project data not shared with third parties"
      ],
      policyUrl: "https://www.oneclicklca.com/privacy-policy/"
    },
    benefits: ["🔬 Analysis", "🌿 Sustainability", "📄 Documentation"],
    aiAssistant: {
      has: true,
      name: "LCA Chat Assistant (Beta)",
      description: "Natural language chat searches 300K+ LCA datapoints to find the right materials directly in your project. Currently in beta.",
      url: "https://help.oneclicklca.com/en/articles/314977-lca-chat-assistant"
    },
    useCase: {
      body: "Conduct life cycle analysis much more quickly to improve embodied carbon outcomes. <a href=\"https://youtu.be/-lsECt-ygrU?si=P74cTnOx9s2Nbcef&t=668\" target=\"_blank\" rel=\"noopener\">▶ Watch example ↗</a><br><br>Improve material selection based on embodied carbon data. <a href=\"https://youtu.be/-lsECt-ygrU?si=I-QDng30pjMK9qGq&t=740\" target=\"_blank\" rel=\"noopener\">▶ Watch example ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "OneClick LCA AI FAQs", url: "https://help.oneclicklca.com/en/articles/394768-artificial-intelligence-ai-implementation-in-one-click-lca-faqs" }
  },

  {
    id: "madaster",
    name: "Madaster",
    url: "https://madaster.com",
    screenshot: "madaster.png",
    group: "carbon",
    aiTech: "Machine Learning — material data automation + circularity scoring",
    aiBehavior: "predictive",
    aiBehaviorLabel: "Predictive",
    projectPhase: "Construction Documents → Retrofit & End-of-Life",
    expertise: "intermediate",
    expertiseLabel: "Intermediate",
    costTier: "paid",
    costLabel: "Paid — ~€150/mo",
    integration: "Revit, IFC, BIM",
    privacy: {
      status: "check",
      training: {
        optOut: "unknown",
        description: "No public documentation found specifically addressing whether uploaded building material data is used for AI model training. Contact Madaster directly to clarify before uploading sensitive client projects.",
        settingPath: null,
        verifyUrl: "https://madaster.com/privacy-statement/"
      },
      bullets: [
        "🏆 ISO 27001 certified",
        "🌐 EU-based servers — data residency outside US",
        "🔍 Verify US data residency + training policy with vendor",
        "📄 Material data stored per building, not shared publicly"
      ],
      policyUrl: "https://madaster.com/privacy-statement/"
    },
    benefits: ["🌿 Sustainability", "🔬 Analysis", "♻️ Circularity"],
    aiAssistant: {
      has: false,
      name: null,
      description: "No in-app AI assistant or chat. Platform is BIM-data-driven with material passport dashboards and reports.",
      url: null
    },
    useCase: {
      body: "Build asset-level material dashboards that unlock sustainability insights — tracking material flows, circularity scores, and embodied carbon across a building portfolio. <a href=\"https://madaster.com/inspiration/unlocking-sustainability-insights-asset-level-dashboards/\" target=\"_blank\" rel=\"noopener\">📄 Read case study ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Madaster Privacy Statement", url: "https://madaster.com/privacy-statement/" }
  },

  {
    id: "qea-tech",
    name: "QEA Tech",
    url: "https://qeatech.com",
    screenshot: "qea-tech.png",
    group: "carbon",
    aiTech: "Machine Learning — envelope audit + predictive analysis",
    aiBehavior: "multi",
    aiBehaviorLabel: "Predictive + Reasoning",
    projectPhase: "Post-Occupancy — Retrofitting",
    expertise: "intermediate",
    expertiseLabel: "Intermediate",
    costTier: "paid",
    costLabel: "Paid — contact vendor",
    integration: "Standalone Web",
    privacy: {
      status: "warn",
      training: {
        optOut: "unknown",
        description: "No public privacy policy or data training documentation found. Do not upload client project data until you have a written data handling agreement from the vendor.",
        settingPath: null,
        verifyUrl: null
      },
      bullets: [
        "⚠️ No public privacy policy found",
        "⚠️ No SOC 2 or ISO 27001 certification confirmed",
        "🚫 Do not upload client building data without written vendor agreement",
        "📞 Contact vendor directly before use on sensitive projects"
      ],
      policyUrl: null
    },
    benefits: ["🔬 Analysis", "🌿 Sustainability", "💡 Decision Support"],
    aiAssistant: {
      has: false,
      name: null,
      description: "No confirmed in-app AI assistant. Interface is audit and report focused.",
      url: null
    },
    useCase: {
      body: "Energy audit of a building envelope to identify heat loss zones and prioritize retrofit improvements. <a href=\"https://edifice-rex.com/case-study-multi-unit-residential-building-murb/\" target=\"_blank\" rel=\"noopener\">📄 MURB case study ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "QEA Tech", url: "https://qeatech.com" }
  },

  // ─── GROUP: OPTIMIZATION ───────────────────────────
  {
    id: "wallacei",
    name: "Wallacei",
    url: "https://www.wallacei.com",
    screenshot: "wallacei.png",
    group: "optimization",
    aiTech: "ML — Evolutionary Algorithm (NSGA-II)",
    aiBehavior: "multi",
    aiBehaviorLabel: "Generative + Predictive",
    projectPhase: "Schematic Design → Design Development",
    expertise: "advanced",
    expertiseLabel: "Advanced",
    costTier: "free",
    costLabel: "Free",
    integration: "Grasshopper (Rhino)",
    privacy: {
      status: "ok",
      training: {
        optOut: "local",
        description: "Runs 100% inside Grasshopper on your local machine. Zero internet connection required. No data is ever transmitted — there is nothing to train on externally.",
        settingPath: "N/A — fully offline. No account, no cloud, no data leaves your machine.",
        verifyUrl: "https://www.wallacei.com/documentation"
      },
      bullets: [
        "💻 100% local — runs inside Grasshopper with no internet required",
        "🔒 Zero data transmitted to any external server",
        "✅ Safest option for all confidential + client projects",
        "📂 No account or login required"
      ],
      policyUrl: null
    },
    benefits: ["⚙️ Optimization", "🔬 Analysis", "✨ Creativity"],
    aiAssistant: {
      has: false,
      name: null,
      description: "No AI assistant — fully local Grasshopper plugin. Interface is node-based parametric workflow with Pareto front data visualizations.",
      url: null
    },
    useCase: {
      body: "Early-stage massing optimization using Grasshopper + Wallacei. Explore trade-offs between shade performance, maximum built-up area, and podium efficiency — with commercial uses at the podium and studio apartments above. Useful for form-finding and objective balancing before programmatic and architectural refinement.<br><br>Optimize the form of a fully glazed tower to achieve the best views possible while balancing solar performance. <a href=\"https://youtu.be/4G25Tl1G4po?si=ZMfVfyJ8BzwVuf5V&t=1700\" target=\"_blank\" rel=\"noopener\">▶ Watch tower optimization example ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "addd.io Feature Comparison", url: "https://www.addd.io/gd" }
  },

  {
    id: "opossum",
    name: "Opossum",
    url: "https://www.food4rhino.com/en/app/opossum",
    screenshot: "opposum.png",
    group: "optimization",
    aiTech: "ML — Surrogate Model (CMA-ES)",
    aiBehavior: "multi",
    aiBehaviorLabel: "Predictive + Generative",
    projectPhase: "Schematic Design → Design Development",
    expertise: "intermediate",
    expertiseLabel: "Intermediate – Advanced",
    costTier: "free",
    costLabel: "Free",
    integration: "Grasshopper (Rhino)",
    privacy: {
      status: "ok",
      training: {
        optOut: "local",
        description: "Runs 100% inside Grasshopper on your local machine. No internet connection required. No data is ever transmitted — there is nothing to train on externally.",
        settingPath: "N/A — fully offline. No account, no cloud, no data leaves your machine.",
        verifyUrl: "https://www.food4rhino.com/en/app/opossum"
      },
      bullets: [
        "💻 100% local — runs inside Grasshopper with no internet required",
        "🔒 Zero data transmitted to any external server",
        "✅ Safest option for all confidential + client projects",
        "📂 No account or login required"
      ],
      policyUrl: null
    },
    benefits: ["⚙️ Optimization", "⚡ Efficiency", "🔬 Analysis"],
    aiAssistant: {
      has: false,
      name: null,
      description: "No AI assistant — fully local Grasshopper plugin. Interface is node-based parametric workflow.",
      url: null
    },
    useCase: {
      body: "Integrated design optimization combining Cyclops and Ladybug for building performance analysis. <a href=\"https://paacademy.com/course/design-integration-with-cyclops-ladybug-wallacei\" target=\"_blank\" rel=\"noopener\">📄 Design integration course ↗</a><br><br>Building performance optimization combining Forma and Opossum for envelope and energy analysis. <a href=\"https://paacademy.com/course/building-performance-with-forma-opossum\" target=\"_blank\" rel=\"noopener\">📄 Building performance course ↗</a><br><br>Timber slab structural optimization using surrogate models. <a href=\"https://youtu.be/zrRpPAWBsEM?si=1ZrklJRb4Kf7FCke&t=1611\" target=\"_blank\" rel=\"noopener\">▶ Watch timber slab example ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Food4Rhino", url: "https://www.food4rhino.com/en/app/opossum" }
  },

  {
    id: "lunchboxml",
    name: "LunchboxML",
    url: "https://www.food4rhino.com/en/app/lunchbox",
    screenshot: "lunchbox-ml.png",
    group: "optimization",
    aiTech: "ML — Regression / Classification / Clustering",
    aiBehavior: "predictive",
    aiBehaviorLabel: "Predictive",
    projectPhase: "Schematic Design → Design Development",
    expertise: "intermediate",
    expertiseLabel: "Intermediate",
    costTier: "free",
    costLabel: "Free",
    integration: "Grasshopper (Rhino) · MS ML.NET",
    privacy: {
      status: "ok",
      training: {
        optOut: "local",
        description: "Runs 100% inside Grasshopper on your local machine using Microsoft ML.NET. No internet connection required for ML operations. Your training data and models stay entirely on your machine.",
        settingPath: "N/A — fully offline ML. Models you train stay local. No data leaves your machine.",
        verifyUrl: "https://www.food4rhino.com/en/app/lunchbox"
      },
      bullets: [
        "💻 100% local — all ML training + inference runs on your machine",
        "🔒 Your training datasets never leave your environment",
        "✅ Safe for all confidential + client projects",
        "🏢 Built on Microsoft ML.NET (US company, open source)"
      ],
      policyUrl: null
    },
    benefits: ["⚡ Efficiency", "🔬 Analysis", "⚙️ Optimization"],
    aiAssistant: {
      has: false,
      name: null,
      description: "No AI assistant — fully local Grasshopper plugin. Interface is node-based ML component workflow.",
      url: null
    },
    useCase: {
      body: "Predict incident solar radiation on a building envelope using machine learning trained on simulation data. <a href=\"https://provingground.io/2025/04/29/weekly-workflow-use-lunchbox-ml-to-predict-solar-radiation/\" target=\"_blank\" rel=\"noopener\">📄 Read workflow tutorial ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Food4Rhino", url: "https://www.food4rhino.com/en/app/lunchbox" }
  },

  // ─── GROUP: GENERATIVE DESIGN ──────────────────────
  {
    id: "finch",
    name: "Finch",
    url: "https://www.finch3d.com",
    screenshot: "finch.png",
    group: "generative",
    aiTech: "Generative AI + Machine Learning",
    aiBehavior: "multi",
    aiBehaviorLabel: "Generative + Predictive",
    projectPhase: "Pre-Design → Schematic Design",
    expertise: "beginner",
    expertiseLabel: "Beginner – Intermediate",
    costTier: "freemium",
    costLabel: "Freemium — ~$150/mo",
    integration: "Revit, Rhino, Grasshopper",
    privacy: {
      status: "check",
      training: {
        optOut: "unknown",
        description: "No public documentation found specifically addressing whether project geometry or floor plan data is used to train Finch's AI models. Contact Finch directly to clarify before uploading sensitive client projects.",
        settingPath: null,
        verifyUrl: "https://www.finch3d.com/privacy-policy"
      },
      bullets: [
        "🔒 Project geometry processed on Finch cloud servers",
        "📄 Project data not shared with third parties per privacy policy",
        "🌐 Norwegian company — EU data standards",
        "🔍 Verify AI training policy with vendor before sensitive use"
      ],
      policyUrl: "https://www.finch3d.com/privacy-policy"
    },
    benefits: ["✨ Creativity", "🔬 Analysis", "🌿 Sustainability"],
    aiAssistant: {
      has: true,
      name: "Finch AI Chat Assistant",
      description: "Natural language chat assistant lets you modify floor plans, update door/window specs, and apply changes across multiple units simultaneously — as shown in the screenshot interface.",
      url: "https://www.finch3d.com"
    },
    useCase: {
      body: "Optimize floor plans for efficient material usage and sustainable performance metrics. <a href=\"https://www.nudesignspaces.com/discover-digital-assets/p/finch-3d\" target=\"_blank\" rel=\"noopener\">📄 See example ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "addd.io Feature Comparison + Finch Privacy Policy", url: "https://www.finch3d.com/privacy-policy" }
  },

  {
    id: "hypar",
    name: "Hypar",
    url: "https://hypar.io",
    screenshot: "hypar.png",
    group: "generative",
    aiTech: "Generative AI — automated building system generation",
    aiBehavior: "generative",
    aiBehaviorLabel: "Generative",
    projectPhase: "Design Development → Construction Administration",
    expertise: "intermediate",
    expertiseLabel: "Intermediate – Advanced",
    costTier: "free",
    costLabel: "Free (open source)",
    integration: "Revit, Rhino, IFC, Web",
    privacy: {
      status: "ok",
      training: {
        optOut: "yes",
        description: "Hypar is open source — the code is publicly auditable on GitHub. As a generative geometry platform (not an LLM), it generates models from rules, not learned patterns from your data. SOC 2 Type II certified.",
        settingPath: "Open source — review their GitHub. Contact Hypar directly for enterprise data handling agreements.",
        verifyUrl: "https://hypar.io/privacy"
      },
      bullets: [
        "🏢 US-based company",
        "🔓 Open source — code is publicly auditable on GitHub",
        "🛡️ SOC 2 Type II certified",
        "🔒 Models processed on Hypar cloud (AWS US regions)"
      ],
      policyUrl: "https://hypar.io/privacy"
    },
    benefits: ["⚡ Efficiency", "✨ Creativity", "📄 Documentation"],
    aiAssistant: {
      has: true,
      name: "Text-to-BIM / Natural Language (Hypar 2.0)",
      description: "Natural language input maps to parametric BIM generation. Hypar 2.0 (Sept 2024) adds AI-assisted layout suggestions. Earlier text-to-BIM chat also available.",
      url: "https://aecmag.com/features/hypar-2-0/"
    },
    useCase: {
      body: "Create variations of 3D models — explore different space distributions around a central corridor <a href=\"https://www.youtube.com/watch?v=EawudYqtjgw\" target=\"_blank\" rel=\"noopener\">▶ Corridor variations ↗</a> or different building placement options on site. <a href=\"https://www.youtube.com/watch?v=6Qw5Pzv9zXs\" target=\"_blank\" rel=\"noopener\">▶ Site placement ↗</a><br><br>Text-to-BIM: generate BIM models from natural language descriptions. <a href=\"https://aecmag.com/ai/hypar-text-to-bim-and-beyond/\" target=\"_blank\" rel=\"noopener\">📄 Text-to-BIM article ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Hypar Privacy Policy + GitHub", url: "https://hypar.io/privacy" }
  },

  {
    id: "autodesk-gen-design",
    name: "Autodesk Generative Design",
    url: "https://www.autodesk.com/solutions/generative-design",
    screenshot: "autodesk-generative.png",
    group: "generative",
    aiTech: "Generative AI + ML — topology optimization",
    aiBehavior: "multi",
    aiBehaviorLabel: "Generative + Reasoning",
    projectPhase: "Schematic Design → Design Development",
    expertise: "intermediate",
    expertiseLabel: "Intermediate – Advanced",
    costTier: "paid",
    costLabel: "Paid — AEC / Fusion 360",
    integration: "Fusion 360, Revit",
    privacy: {
      status: "check",
      training: {
        optOut: "unknown",
        description: "Autodesk's AI Transparency Cards show some features offer Opt-in/Opt-out on data use for model improvement — but Generative Design specifically is not clearly documented. Check the AI Transparency Cards for the exact feature and contact Autodesk for a definitive answer.",
        settingPath: "Check: Autodesk Account → Privacy Settings → Data Collection. Also review AI Transparency Card for Fusion/Revit Generative Design feature.",
        verifyUrl: "https://www.autodesk.com/trust/trusted-ai/ai-transparency-cards"
      },
      bullets: [
        "🛡️ SOC 2 Type II certified",
        "📋 CCPA compliant (CA, TX, VA, CO, CT state rights)",
        "🏢 US-based company (San Francisco, CA)",
        "🔒 Data encrypted in transit + at rest (AES-256)"
      ],
      policyUrl: "https://www.autodesk.com/trust/privacy"
    },
    benefits: ["✨ Creativity", "⚙️ Optimization", "🌿 Sustainability"],
    aiAssistant: {
      has: true,
      name: "TileGPT + Autodesk AI Research Tools",
      description: "TileGPT (Autodesk University 2023) enables natural language prompting to explore generative building design. Autodesk AI Research also developed tools for intuitive sustainable design exploration via generative AI.",
      url: "https://www.autodesk.com/autodesk-university/class/TileGPT-Generative-AI-Tools-for-Intuitive-Building-Design-Exploration-2023"
    },
    useCase: {
      body: "Use Generative Design in Revit to explore designs that maximize indoor daylight, meet desired window-to-wall ratio requirements, and incorporate renewable energy via rooftop solar panels. <a href=\"https://www.autodesk.com/customer-stories/mg-aec\" target=\"_blank\" rel=\"noopener\">📄 MG AEC customer story ↗</a>",
      notesPlaceholder: "Add your own project notes or observations…"
    },
    source: { name: "Autodesk AI Transparency Cards", url: "https://www.autodesk.com/trust/trusted-ai/ai-transparency-cards" }
  }

];

// ─── GROUP METADATA ────────────────────────────────
const GROUPS = {
  analysis:     { icon: "🔬", label: "Analysis & Environmental Simulation" },
  carbon:       { icon: "🌿", label: "Carbon, Materials & Lifecycle" },
  optimization: { icon: "⚙️", label: "Parametric Optimization (Grasshopper / Rhino)" },
  generative:   { icon: "✨", label: "Generative & Computational Design" }
};
