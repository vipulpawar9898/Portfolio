import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Vipul",
  lastName: "Pawar",
  name: `Vipul Pawar`,
  role: "AI Engineer",
  avatar: "/images/avatar.jpg",
  email: "vipulpawar81077@gmail.com",
  location: "Asia/Kolkata", // IANA time zone, used for the clock in the header
  city: "Bengaluru, India", // shown in the header and on the about page
  languages: [], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
  // Replace public/resume.pdf with your latest resume
  resume: "/resume.pdf",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <></>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/vipul-pawar-1104vip/",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/vipulpawar9898",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} | ${person.role}`,
  description:
    "AI Engineer building production voice agents and LLM backends. Experience at MySivi AI (YC W22) and AcceleratorX.",
  headline: <>Building AI that listens, thinks and speaks.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Reviewly</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/reviewly",
  },
  subline: (
    <>
      {person.role} at{" "}
      <Text as="span" size="xl" weight="strong">
        MySivi AI
      </Text>{" "}
      (YC W22). I build real-time voice agents and LLM backends used by millions.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.city}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm an AI Engineer at MySivi AI (YC W22, 10M+ downloads), where I built the real-time voice
        calling feature for MySivi's AI character app (1M+ downloads). Before that I built an AI
        outbound calling platform at AcceleratorX.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "MySivi AI (YC W22, 10M+ downloads)",
        timeframe: "June 2026 - Present",
        role: "AI Engineer (Internship) · Bengaluru",
        achievements: [
          <>
            Built real-time voice calling for MySivi's AI character app: 50K+ calls/day across 60+
            AI characters on one reusable voice architecture.
          </>,
          <>
            Shipped two voice pipelines: Gemini Live (streaming, interruption handling in Indian
            languages, session resumption, context compression) and a modular STT → LLM → TTS
            pipeline.
          </>,
          <>
            Redesigned the AI backend over gRPC so Gemma 4 on one NVIDIA H100 (Vertex AI) serves 97%
            of requests at ~1,000 RPM, with automatic fallback to Gemini 2.5 Flash.
          </>,
          <>Migrated two production apps from Gemini to Gemma; ~53% lower input-token cost on Bedrock.</>,
          <>
            Built AI agents for load and quality testing across AWS Bedrock, GCP Vertex AI, Azure
            and Databricks.
          </>,
        ],
        images: [],
      },
      {
        company: "AcceleratorX",
        timeframe: "July 2025 - June 2026",
        role: "AI Engineer (Internship) · Bengaluru",
        achievements: [
          <>Built an AI outbound calling platform (LiveKit, Plivo SIP) that ran ~15 campaigns.</>,
          <>4-stage voice pipeline in 11 Indian languages, sub-second latency, 50-100 concurrent calls.</>,
          <>Deployed a RAG agent chatbot serving ~100 users/day.</>,
          <>Agent dashboard with 30 live agents, each with its own RAG knowledge base.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "IIIT Nagpur",
        description: <>B.Tech, Electronics and Communication Engineering (2022 - 2026)</>,
      },
    ],
  },
  achievements: {
    display: true, // set to false to hide this section
    title: "Achievements",
    items: [
      { name: "Winner", description: <>NMIMS Ideahub Hackathon</> },
      { name: "Winner", description: <>Hacktoberfest 2024</> },
      { name: "Runner-up", description: <>Smart India Hackathon 2024</> },
      { name: "ML Specialization", description: <>Coursera</> },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "GenAI",
        tags: [
          "LLMs",
          "RAG",
          "AI agents",
          "Multi-agent systems",
          "LangGraph",
          "LangChain",
          "MCP",
          "Tool calling",
        ].map((name) => ({ name })),
      },
      {
        title: "Voice AI",
        tags: [
          "Gemini Live",
          "LiveKit",
          "ElevenLabs",
          "Deepgram",
          "STT → LLM → TTS",
          "SIP/WebRTC",
        ].map((name) => ({ name })),
      },
      {
        title: "Backend",
        tags: [
          "Python",
          "FastAPI",
          "gRPC",
          "REST",
          "WebSockets",
          "PostgreSQL",
          "Redis",
          "Kafka",
        ].map((name) => ({ name })),
      },
      {
        title: "Cloud",
        tags: [
          "AWS Bedrock",
          "GCP Vertex AI",
          "Azure",
          "Databricks",
          "Docker",
          "Kubernetes",
          "NVIDIA H100",
        ].map((name) => ({ name })),
      },
      {
        title: "ML",
        tags: ["PyTorch", "scikit-learn", "Hugging Face", "vLLM", "LoRA fine-tuning"].map(
          (name) => ({ name }),
        ),
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: `Blog – ${person.name}`,
  description: `Writing by ${person.name}`,
  // Disabled in once-ui.config.ts. Add .mdx files to app/blog/posts and enable the route to use it.
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `AI and backend projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Disabled in once-ui.config.ts
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
