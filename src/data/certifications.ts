export type CertVendor = "Microsoft" | "Oracle" | "Google" | "GitHub" | "Red Hat";

export const VENDORS = ["All", "Microsoft", "Oracle", "Google", "GitHub", "Red Hat"] as const;
export type VendorFilter = (typeof VENDORS)[number];

export type CertItem = {
  vendor: CertVendor;
  title: string;
  level: string;
  brandColor: string;
  image: string;
  link: string;
  featured?: boolean;
  area: { es: string; en: string };
  summary: { es: string; en: string };
  skills: string[];
};

export const certifications: CertItem[] = [
  {
    vendor: "Microsoft",
    title: "Fabric Data Engineer Associate",
    level: "Associate",
    brandColor: "#4f1bf7",
    image: "/certs/microsoft-certified-associate-badge-data.svg",
    link: "/pdfs/DataEnginnerFa.pdf",
    featured: true,
    area: { es: "Ingeniería de Datos", en: "Data Engineering" },
    summary: {
      es: "Diseño e implementación de lakehouses, pipelines de ingesta, Spark y modelos analíticos unificados en Microsoft Fabric.",
      en: "Designing and implementing lakehouses, ingestion pipelines, Spark workloads, and unified analytics models in Microsoft Fabric.",
    },
    skills: ["Microsoft Fabric", "Lakehouse & Spark", "Data Pipelines"],
  },
  {
    vendor: "Microsoft",
    title: "Fabric Analytics Engineer Associate",
    level: "Associate",
    brandColor: "#00d67d",
    image: "/certs/microsoft-certified-associate-badge-data.svg",
    link: "/pdfs/fabric-analytics-engineer.pdf",
    featured: true,
    area: { es: "Analítica & BI", en: "Analytics & BI" },
    summary: {
      es: "Modelado semántico empresarial, optimización DAX y gobierno analítico de extremo a extremo con Power BI y Fabric.",
      en: "Enterprise semantic modeling, DAX optimization, and end-to-end analytics governance across Power BI and Fabric.",
    },
    skills: ["Power BI & DAX", "Semantic Models", "Enterprise BI"],
  },
  {
    vendor: "Oracle",
    title: "OCI Data Science Professional",
    level: "Professional",
    brandColor: "#ffe44d",
    image: "/certs/oci-data-science.png",
    link: "/pdfs/DataScienteOracle.pdf",
    featured: true,
    area: { es: "Ciencia de Datos & IA", en: "Data Science & AI" },
    summary: {
      es: "Ciclo completo de Machine Learning y MLOps en Oracle Cloud: entrenamiento distribuido, evaluación y despliegue de modelos.",
      en: "End-to-end Machine Learning and MLOps lifecycle on Oracle Cloud: distributed training, evaluation, and model deployment.",
    },
    skills: ["OCI Data Science", "MLOps & Pipelines", "Model Deployment"],
  },
  {
    vendor: "Oracle",
    title: "OCI AI Foundations",
    level: "Foundations",
    brandColor: "#ea580c",
    image: "/certs/oci-ai.png",
    link: "/pdfs/IAOracle.pdf",
    area: { es: "Inteligencia Artificial", en: "Artificial Intelligence" },
    summary: {
      es: "Fundamentos de Deep Learning, IA generativa, LLMs y servicios cognitivos gestionados en Oracle Cloud Infrastructure.",
      en: "Core foundations of Deep Learning, Generative AI, LLMs, and managed cognitive services on Oracle Cloud Infrastructure.",
    },
    skills: ["Generative AI", "LLMs & Vision", "OCI AI Services"],
  },
  {
    vendor: "Oracle",
    title: "OCI Foundations",
    level: "Associate",
    brandColor: "#00d67d",
    image: "/certs/oci-foundations.png",
    link: "/pdfs/AssociateOracle.pdf",
    area: { es: "Arquitectura Cloud", en: "Cloud Architecture" },
    summary: {
      es: "Arquitectura base en la nube de Oracle: cómputo, redes virtuales, almacenamiento, IAM y modelos de costos.",
      en: "Core Oracle Cloud architecture covering compute, virtual networking, storage, IAM, and cloud economics.",
    },
    skills: ["OCI Core & VCN", "IAM & Security", "Cloud Storage"],
  },
  {
    vendor: "Microsoft",
    title: "Azure Data Fundamentals",
    level: "Fundamentals",
    brandColor: "#0078d4",
    image: "/certs/microsoft-certified-fundamentals-badge.svg",
    link: "/pdfs/DataFudamento.pdf",
    area: { es: "Datos en la Nube", en: "Cloud Data" },
    summary: {
      es: "Conceptos clave de cargas relacionales, NoSQL y analítica moderna sobre servicios administrados de Microsoft Azure.",
      en: "Core concepts of relational, NoSQL, and modern analytics workloads on Microsoft Azure managed data services.",
    },
    skills: ["Azure SQL", "NoSQL & Cosmos", "Analytics Core"],
  },
  {
    vendor: "GitHub",
    title: "GitHub Foundations",
    level: "Foundations",
    brandColor: "#11131a",
    image: "/certs/github-foundations.svg",
    link: "/pdfs/Github_Fudamentos.pdf",
    area: { es: "DevOps & Colaboración", en: "DevOps & Collaboration" },
    summary: {
      es: "Control de versiones Git, flujos de Pull Requests, gestión de repositorios, automatización base y colaboración ágil.",
      en: "Git version control, Pull Request workflows, repository governance, core automation, and agile team collaboration.",
    },
    skills: ["Git & Branches", "GitHub Flow", "Actions & Issues"],
  },
  {
    vendor: "Red Hat",
    title: "Red Hat AI Foundations",
    level: "Executive",
    brandColor: "#ee0000",
    image: "/certs/red-hat-ai-foundations.png",
    link: "/pdfs/red-hat-ai-foundations.pdf",
    area: { es: "IA Empresarial", en: "Enterprise AI" },
    summary: {
      es: "Estrategia de adopción de IA generativa, plataformas open source y casos de uso productivos en entornos empresariales.",
      en: "Enterprise Generative AI adoption strategy, open-source platforms, and production-ready business use cases.",
    },
    skills: ["Enterprise AI", "Open Source MLOps", "AI Strategy"],
  },
  {
    vendor: "Google",
    title: "Google Data Analytics",
    level: "Professional",
    brandColor: "#4285f4",
    image: "/certs/google-data-analytics.png",
    link: "/pdfs/google-data-analytics.pdf",
    area: { es: "Analítica de Datos", en: "Data Analytics" },
    summary: {
      es: "Limpieza, análisis exploratorio, consultas SQL, programación en R y visualización ejecutiva orientadas a decisiones.",
      en: "Data cleaning, exploratory analysis, SQL querying, R programming, and executive dashboards for data-driven decisions.",
    },
    skills: ["SQL & R", "Tableau Dashboards", "Data Cleaning"],
  },
  {
    vendor: "Google",
    title: "Google IT Automation with Python",
    level: "Professional",
    brandColor: "#008a52",
    image: "/certs/google-it-automation-python.png",
    link: "/pdfs/google-it-automation-python.pdf",
    area: { es: "Automatización & Sistemas", en: "Automation & Systems" },
    summary: {
      es: "Scripting con Python, automatización de tareas Linux, control de versiones Git y gestión de configuración en la nube.",
      en: "Python scripting, Linux task automation, Git version control, and cloud configuration management at scale.",
    },
    skills: ["Python Scripting", "Linux & Bash", "Troubleshooting"],
  },
  {
    vendor: "Google",
    title: "Google Cybersecurity",
    level: "Professional",
    brandColor: "#4f1bf7",
    image: "/certs/google-cybersecurity.png",
    link: "/pdfs/google-cybersecurity.pdf",
    area: { es: "Ciberseguridad", en: "Cybersecurity" },
    summary: {
      es: "Detección de amenazas, análisis SIEM, endurecimiento de redes Linux/SQL y respuesta estructurada ante incidentes.",
      en: "Threat detection, SIEM log analysis, Linux/SQL network hardening, and structured incident response workflows.",
    },
    skills: ["SIEM & Logs", "Network Security", "Incident Response"],
  },
  {
    vendor: "Google",
    title: "Google AI Essentials",
    level: "Specialization",
    brandColor: "#00d67d",
    image: "/certs/google-ai-essentials.png",
    link: "/pdfs/google-ai-essentials.pdf",
    area: { es: "Productividad con IA", en: "AI Productivity" },
    summary: {
      es: "Ingeniería de prompts efectiva, automatización de flujos cotidianos y uso responsable de modelos generativos.",
      en: "Effective prompt engineering, workflow acceleration, and responsible deployment of generative AI models.",
    },
    skills: ["Prompt Design", "AI Workflows", "Responsible AI"],
  },
  {
    vendor: "Google",
    title: "Google IT Support",
    level: "Professional",
    brandColor: "#11131a",
    image: "/certs/google-it-support.png",
    link: "/pdfs/google-it-support.pdf",
    area: { es: "Infraestructura & Redes", en: "Infrastructure & Ops" },
    summary: {
      es: "Redes TCP/IP, administración de sistemas operativos, directorio activo y diagnóstico integral de infraestructura.",
      en: "TCP/IP networking, OS administration, directory services, and full-stack infrastructure diagnostics.",
    },
    skills: ["Networking DNS/IP", "SysAdmin", "Security Basics"],
  },
  {
    vendor: "Google",
    title: "Google Project Management",
    level: "Professional",
    brandColor: "#4f1bf7",
    image: "/certs/google-project-management.png",
    link: "/pdfs/google-project-management.pdf",
    area: { es: "Gestión de Proyectos", en: "Project Management" },
    summary: {
      es: "Planificación ágil con Scrum, gestión de riesgos, seguimiento de entregables y coordinación técnica multidisciplinaria.",
      en: "Agile planning with Scrum, risk mitigation, milestone tracking, and cross-functional technical delivery.",
    },
    skills: ["Agile & Scrum", "Risk Management", "Delivery Ops"],
  },
  {
    vendor: "Google",
    title: "Google Digital Marketing & E-commerce",
    level: "Professional",
    brandColor: "#0284c7",
    image: "/certs/google-digital-marketing.png",
    link: "/pdfs/google-digital-marketing.pdf",
    area: { es: "Growth & Producto Digital", en: "Growth & E-commerce" },
    summary: {
      es: "Analítica de conversión, embudos digitales, SEO técnico y métricas de retención orientadas a producto.",
      en: "Conversion analytics, digital acquisition funnels, technical SEO, and product-led retention metrics.",
    },
    skills: ["Analytics & SEO", "Conversion Funnels", "Growth Metrics"],
  },
];

export const technicalBadges = [
  { title: "MongoDB Skill", image: "/badges/from-relational-model-sql-to-mongodbs-document-mode.1.png" },
  { title: "GCP Computing Foundations", image: "/badges/google-cloud-computing-foundations-certificate.png" },
  { title: "GCP Data Analytics", image: "/badges/google-cloud-data-analytics-certificate.png" },
  { title: "GCP Cloud Engineering", image: "/badges/google-cloud-engineering-certificate.png" },
  { title: "Linux DevOps & SRE (LFS162)", image: "/badges/lfs162-introduction-to-devops-and-site-reliability-.png" },
  { title: "Data Science Python", image: "/badges/data-science-essentials-with-python.png" },
  { title: "Cisco Data Science", image: "/badges/core-skills-learning-path.png" },
];
