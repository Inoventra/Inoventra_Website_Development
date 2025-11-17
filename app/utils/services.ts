export type ServiceSubsection = {
  heading: string;
  title?: string;
  description?: string;
  whatWeOffer?: string[];
  whyChooseUs?: string[];
  ourApproach?: string[];
  whatYouGain?: string[];
  whoItsFor?: string;
};

export type ServiceContent = {
  slug: string;
  heading: string;
  title?: string;
  description?: string;
  subsections?: ServiceSubsection[];
  about?: string;
  whyUs?: {
    title: string;
    description: string;
    benefits?: { title: string; text: string }[];
  };
  whyInvestInTraining?: {
    title: string;
    description: string;
    reasons?: { title: string; text: string }[];
  };
  technologiesWeOfferTrainingOn?: string[];
  callToAction?: string;
};

export const servicesData: ServiceContent[] = [
  {
    slug: "engineering",
    heading: "ENGINEERING SERVICES",
    title: "Building Reliable, Scalable & Modern Digital Products",
    description:
      "Our Engineering unit is dedicated to helping businesses transform ideas into powerful, real-world digital solutions. We design and develop products that are secure, user-friendly, and built for scale.",
    subsections: [
      {
        heading: "Mobile App Development",
        title: "Build world-class mobile experiences that delight users",
        description:
          "At Inoventra, we design and develop mobile apps that are fast, secure, and ready to scale. Whether you’re building a consumer app, fintech solution, logistics platform, or internal workplace tool, our team delivers intuitive mobile experiences tailored to your business goals.",
        whatWeOffer: [
          "iOS & Android App Development (Native & Cross-platform)",
          "UI/UX Design & Prototyping",
          "API & Backend Development",
          "App Testing & Quality Assurance",
          "App Store Deployment & Maintenance",
          "Performance Optimisation & Scalability",
        ],
        whyChooseUs: [
          "Human-centred, modern UI/UX",
          "High security and performance",
          "Scalable backend architecture",
          "Experience building products for the African and UK markets",
          "Fast delivery with agile development",
        ],
      },
      {
        heading: "Web Development",
        title: "Your digital identity, built with precision",
        description:
          "Your website is often the first impression people have of your business — we help you make it exceptional. Our websites are fast, responsive, visually appealing, and strategically designed to convert visitors into customers.",
        whatWeOffer: [
          "Corporate Websites",
          "Landing Pages & Marketing Sites",
          "E-commerce Websites",
          "Web Portals & Custom Platforms",
          "CMS Development (WordPress, Webflow, Custom)",
          "Website Redesign & Optimization",
        ],
        whyChooseUs: [
          "Mobile responsiveness across all devices",
          "SEO-ready structure",
          "Clean, modern visuals",
          "Fast loading speed",
          "Secure hosting and best practices",
          "Integration with analytics, payment systems, CRMs, etc.",
        ],
      },
      {
        heading: "Software Development",
        title: "Custom software built for efficiency, automation, and growth",
        description:
          "We help businesses build powerful digital systems that automate workflows, improve operations, and solve real-world problems. From backend systems to full enterprise applications, we provide end-to-end software development tailored to your unique business needs.",
        whatWeOffer: [
          "Custom Web Applications",
          "Enterprise Systems & Management Tools",
          "Workflow Automation & Integration",
          "API Development & System Integration",
          "Database Design & Architecture",
          "Cloud-native Software Solutions",
        ],
        ourApproach: [
          "We analyse your business processes",
          "Identify opportunities for automation and improvement",
          "Build scalable software aligned with your operations",
          "Deliver iterative releases through Agile methodology",
        ],
      },
    ],
  },
  {
    slug: "consultancy",
    heading: "CONSULTANCY SERVICES",
    description:
      "Our Consultancy services help organisations unlock growth by making smarter, technologydriven decisions. We combine strategy, data, and innovation to position your business for longterm success.",
    subsections: [
      {
        heading: "Data Analytics",
        title: "Turn your data into insights, clarity, and real business value",
        description:
          "Data is only powerful when it guides decision-making. At Inoventra, we help organisations extract meaning from their data — enabling smarter, faster, and more accurate decisions.",
        whatWeOffer: [
          "Business Analytics & Reporting",
          "Power BI / Tableau Dashboard Development",
          "Data Cleaning & Quality Management",
          "Advanced Analytics & Screening",
          "Customer Insights & Behaviour Analysis",
          "KPI Development & Performance Measurement",
        ],
        whatYouGain: [
          "Clarity on your business metrics",
          "Understanding customer behaviours and opportunities",
          "Improved operational efficiency",
          "Reports and dashboards your team will actually use",
          "Better strategic planning and cost savings",
        ],
      },
      {
        heading: "Cloud Solutions",
        title: "Build, migrate, and scale with cloud technology",
        description:
          "Cloud computing is the foundation of modern business. We help organisations migrate to the cloud, optimise existing systems, and build cloud-native products that are secure, flexible, and cost-efficient.",
        whatWeOffer: [
          "Cloud Migration (AWS, Azure, GCP)",
          "Cloud Architecture & Infrastructure Setup",
          "DevOps & CI/CD Pipelines",
          "Cloud Security & Compliance",
          "Serverless & Containerized Solutions",
          "Cloud Cost Optimisation",
        ],
        whyChooseUs: [
          "Improve operational speed",
          "Reduce infrastructure costs",
          "Ensure high uptime and security",
          "Scale your systems easily as you grow",
          "Stay aligned with global best practices",
        ],
        whoItsFor:
          "Startups, enterprises, government agencies, productivity-driven teams, and businesses expanding digitally.", // Unique key kept for this section
      },
      {
        heading: "Artificial Intelligence (AI)",
        title: "Integrate smart, automated intelligence into your business",
        description:
          "AI is transforming industries — and we help your organisation tap into its power. From predictive analytics to intelligent automation, we create AI systems that improve efficiency, enhance customer experience, and unlock new opportunities.",
        whatWeOffer: [
          "AI Chatbots & Virtual Assistants",
          "Predictive Analytics Models",
          "Machine Learning Solutions",
          "Recommendation Systems",
          "AI-powered Customer Support Tools",
          "Business Process Automation",
        ],
      },
      {
        heading: "Digital Marketing",
        title: "Grow your brand, increase sales, and reach the right audience",
        description:
          "We help businesses build visibility, attract customers, and generate sales through data-driven digital marketing strategies.",
        whatWeOffer: [
          "Social Media Management",
          "SEO (Search Engine Optimisation)",
          "Content Creation & Branding",
          "Paid Advertising (Google Ads, Meta Ads)",
          "Email Marketing & Automation",
          "Marketing Strategy & Analytics",
        ],
        whyChooseUs: [
          "Strategies based on data, not guesswork",
          "Clear monthly reports",
          "Targeted campaigns tailored to your audience",
          "Consistent brand messaging",
          "Affordable for SMEs and startups",
        ],
      },
    ],
  },
  {
    slug: "training",
    heading: "TRAINING & ADVISORY",
    title: "Developing the Skills for a Modern, Digital Workforce",
    description:
      "Our training programmes are designed with a deep understanding that every organisation has unique learning needs. That's why we take a fully customized approach, tailoring each course to suit the specific audience, industry, and skill level involved. From defining the learning objectives to curating the content, case studies, and practical exercises, we ensure that the training directly aligns with your operational goals. This personalised structure allows your team to gain relevant, applicable skills that can be immediately implemented within your organisation.",
    about:
      "At Inoventra, we believe that people are the foundation of every successful digital transformation. Our Training & Advisory services are built to equip individuals, teams, and organisations with the technical skills, strategic thinking, and practical experience needed to thrive in today’s fast-evolving digital landscape.",
    whyUs: {
      title: "A Training Partner That Understands Your Business",
      description:
        "At Inoventra, we do more than teach — we transform capability. Here's what sets us apart:",
      benefits: [
        {
          title: "Tailored Training for Your Needs",
          text: "Every organisation has different teams, challenges, and goals. Our programmes are customised to match your industry, audience level, and the exact skills you want to develop.",
        },
        {
          title: "Practical, Real-World Learning",
          text: "We use hands-on exercises, case studies, industry datasets, and interactive sessions to ensure practical understanding — not just textbook knowledge.",
        },
        {
          title: "Delivered by Industry Experts",
          text: "Our trainers are seasoned professionals in data, cloud, product, and software engineering, bringing years of experience from UK, African, and global industries.",
        },
        {
          title: "Flexible Delivery Options",
          text: "Choose physical, virtual, hybrid, intensive bootcamps, corporate workshops, or long-term training plans — whatever suits your schedule.",
        },
        {
          title: "Ongoing Advisory Support",
          text: "Training doesn’t end after the session. We offer advisory guidance, project support, and continuous learning recommendations to ensure sustained improvement.",
        },
      ],
    },
    whyInvestInTraining: {
      title:
        "Empower Your Team. Improve Performance. Strengthen Your Business.",
      description:
        "Investing in training is one of the most effective ways to scale your organisation sustainably. Here's why it matters:",
      reasons: [
        {
          title: "Stay Competitive in a Digital World",
          text: "Investing in training is one of the most effective ways to scale your organisation sustainably. Here’s why it matters:",
        },
        {
          title: "Improve Productivity and Operational Efficiency",
          text: "Technology evolves rapidly. Teams that don’t upskill are left behind. Training ensures your organisation stays ahead of the curve.",
        },
        {
          title: "Build Internal Capabilities",
          text: "When employees understand how to use modern tools, data, and systems, their performance improves — reducing errors, delays, and manual processes.",
        },

        {
          title: "Build Internal Capabilities",
          text: "Instead of outsourcing every task, you empower your team with the skills to manage and improve digital operations internally.",
        },
      ],
    },
    technologiesWeOfferTrainingOn: [
      "Microsoft SQL Server",
      "Power BI",
      "Azure",
      "Excel",
      "PowerPoint",
      "Tableau",
    ],
    callToAction:
      "Ready to Build a Future-Ready Workforce? Whether you’re training a team of 3 or an organisation of 300.",
  },
];

export default servicesData;
