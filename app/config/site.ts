export const siteConfig = {
  name: "Viber Studio",
  tagline: "Build the Future, One Vibe at a Time",
  brand: {
    primary: "#0052D4",
    background: "#0a0a0a",
    surface: "#111111",
    border: "#1a1a1a",
  },
  products: [
    {
      id: "vibe-oh",
      name: "Vibe OH",
      subtitle: "Office Hours",
      description: "与顶级创始人和投资人面对面，获取最直接的创业反馈与资源对接。",
      tag: "Community",
      accent: "#0052D4",
      href: "/vibe-oh",
      intro:
        "Vibe OH（Office Hours）是奇绩创坛的旗舰社区项目，将早期创始人与顶级投资人、运营专家及领域大牛直接连接。通过结构化的交流环节与开放对话，创始人能够获得最直接的反馈、战略指导，以及加速从零到一所需的人脉资源。",
      sections: [
        {
          index: "01",
          en: "Session Formats",
          zh: "活动形式",
          items: ["1-on-1 Founder Deep Dives", "Group Roundtables", "Expert AMA Sessions", "Demo & Feedback Circles"],
        },
        {
          index: "02",
          en: "Featured Mentors",
          zh: "导师阵容",
          items: ["YC Alumni Network", "Series A/B Operators", "Technical Domain Experts", "MiraclePlus Partners"],
        },
        {
          index: "03",
          en: "Past Highlights",
          zh: "往期精选",
          items: [
            { title: "From 0 to PMF in 90 Days", year: "2024" },
            { title: "Building in Public: Lessons Learned", year: "2024" },
            { title: "AI-first Product Strategy", year: "2025" },
          ],
        },
      ],
    },
    {
      id: "vibe-pmf",
      name: "Vibe PMF",
      subtitle: "Product Market Fit",
      description: "系统化验证你的产品假设，用数据驱动找到真正的市场契合点。",
      tag: "Methodology",
      accent: "#0052D4",
      href: "/vibe-pmf",
      intro:
        "Vibe PMF is a systematic methodology for validating product-market fit, developed from MiraclePlus's experience with hundreds of early-stage startups. It combines quantitative signal tracking with qualitative user research to help founders cut through noise, identify genuine traction, and make data-driven decisions at every stage of growth.",
      sections: [
        {
          index: "01",
          en: "Core Framework",
          zh: "核心方法论",
          items: ["Signal Identification", "Hypothesis Testing Loop", "Retention Cohort Analysis", "NPS & Qualitative Depth"],
        },
        {
          index: "02",
          en: "Toolkits",
          zh: "工具包",
          items: ["PMF Survey Template", "Retention Dashboard", "User Interview Playbook", "Pivot Decision Matrix"],
        },
        {
          index: "03",
          en: "Case Studies",
          zh: "案例研究",
          items: [
            { title: "Consumer App: Finding the Aha Moment", year: "2024" },
            { title: "B2B SaaS: ICP Narrowing Strategy", year: "2024" },
            { title: "AI Tool: Measuring Stickiness", year: "2025" },
          ],
        },
      ],
    },
    {
      id: "vibe-mp",
      name: "Vibe MP",
      subtitle: "MiraclePlus",
      description: "奇绩创坛官方加速项目，为最具潜力的早期团队提供资金与全程支持。",
      tag: "Accelerator",
      accent: "#0052D4",
      href: "/vibe-mp",
      intro:
        "Vibe MP 是奇绩创坛的效能引擎，致力于通过 AI 放大人类潜能。我们将前沿大语言模型能力与内部工作流深度融合，打造了一套自主运行的 Skills 体系与专项实践，加速从创意到 PMF 的全链路跃迁。探索我们自研的工具、内部应用与论文复现案例。",
    },
  ],
};
