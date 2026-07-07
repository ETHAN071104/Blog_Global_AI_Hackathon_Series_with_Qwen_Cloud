import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const images = {
  landing: {
    src: "/blog/landing-page.png",
    label: "Landing page screenshot",
    available: true,
  },
  architecture: {
    src: "/blog/architecture-diagram.jpeg",
    label: "System architecture diagram",
    expected: "/blog/architecture-diagram.png",
    available: true,
  },
  studioInput: {
    src: "/blog/studio-input.png",
    label: "Studio input screenshot",
    available: true,
  },
  agentStreaming: {
    src: "/blog/agent-streaming.png",
    label: "Agent streaming screenshot",
    available: true,
  },
  blueprintOutput: {
    src: "/blog/blueprint-output.png",
    label: "Blueprint output screenshot",
    available: true,
  },
  qwenConfig: {
    src: "/blog/qwen-config.png",
    label: "Qwen config screenshot",
    available: true,
  },
  alibabaProof: {
    src: "/blog/alibaba-cloud-proof.png",
    label: "Alibaba Cloud proof screenshot",
    available: true,
  },
  githubRepo: {
    src: "/blog/github-repo.png",
    label: "GitHub repository screenshot",
    available: true,
  },
};

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

function PlaceholderImage({ label, expected }) {
  return (
    <div className="placeholder-image" role="img" aria-label={`${label} placeholder`}>
      <div className="placeholder-grid" />
      <div className="placeholder-content">
        <span className="placeholder-kicker">Screenshot slot</span>
        <strong>{label}</strong>
        <span>{expected}</span>
      </div>
    </div>
  );
}

function ScreenshotCard({ image, className = "", contain = false }) {
  return (
    <figure className={`screenshot-card ${className}`}>
      {image.available ? (
        <img
          src={image.src}
          alt={image.label}
          className={contain ? "image-contain" : ""}
          loading="lazy"
        />
      ) : (
        <PlaceholderImage label={image.label} expected={image.expected} />
      )}
      <figcaption>
        <span>{image.label}</span>
        <small>{image.available ? image.src : "Placeholder until final capture is added"}</small>
      </figcaption>
    </figure>
  );
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="section-header">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

function ProofCard({ title, value, text }) {
  return (
    <article className="proof-card">
      <span>{title}</span>
      <strong>{value}</strong>
      <p>{text}</p>
    </article>
  );
}

function TimelineItem({ stage, title, children }) {
  return (
    <article className="timeline-item">
      <div className="timeline-stage">{stage}</div>
      <div className="timeline-dot" aria-hidden="true" />
      <div className="timeline-content">
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </article>
  );
}

function MetricCard({ change, label, before, after, caption }) {
  return (
    <article className="metric-card">
      <div className="metric-hero">
        <strong>{change}</strong>
        <span>{label}</span>
      </div>
      <div className="metric-compare" aria-label="Token range comparison">
        <div>
          <span>Before</span>
          <strong>{before}</strong>
        </div>
        <div>
          <span>After</span>
          <strong>{after}</strong>
        </div>
      </div>
      <p>{caption}</p>
    </article>
  );
}

function DecisionCard({ title, children }) {
  return (
    <article className="decision-card">
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

const badges = [
  "Global AI Hackathon Series with Qwen Cloud",
  "Track 3: Agent Society",
  "Qwen / DashScope API",
  "Alibaba Cloud ECS Backend",
  "FastAPI + SSE Streaming",
  "SQLite Session Memory",
];

const overview = [
  {
    title: "Raw idea in",
    text: "The user enters a rough startup concept, even if it is still vague, messy, or too ambitious.",
  },
  {
    title: "Agent society runs",
    text: "Specialized agents research, challenge assumptions, debate tradeoffs, and narrow the MVP.",
  },
  {
    title: "Blueprint out",
    text: "The result is organized into MVP scope, business model, technical architecture, risks, and roadmap.",
  },
];

const agentCards = [
  ["RESEARCH AGENT", "Signals before opinions."],
  ["DEBATE ENGINE", "Specialists challenge each other."],
  ["MVP SCOPE GUARD", "Prevents the idea from becoming a full system."],
  ["REPORT GENERATOR", "Blueprint, not transcript."],
];

const timeline = [
  [
    "Stage 1",
    "Starting with CAMEL AI",
    "The first approach explored CAMEL AI as a ready-made multi-agent base. It helped validate the concept, but the orchestration shape did not match the product experience we needed.",
  ],
  [
    "Stage 2",
    "Prompt Engineering Was Not Enough",
    "Better prompts improved individual responses, but they did not create a durable workflow. The system needed memory, routing, debate state, and clear boundaries.",
  ],
  [
    "Stage 3",
    "Workforce Became Too Expensive",
    "Running every specialist for every idea created heavy token usage. The product needed to spend reasoning only where the idea actually required it.",
  ],
  [
    "Stage 4",
    "Building Our Own Orchestration Engine",
    "A custom workflow made it possible to control agent order, shared context, and final output structure. This became the core of Society Agent.",
  ],
  [
    "Stage 5",
    "Playwright for Every Agent Failed",
    "Giving each agent its own browsing process was too slow and costly. The architecture moved toward shared research instead of isolated browser sessions.",
  ],
  [
    "Stage 6",
    "One Researcher for the Entire Team",
    "The research agent gathers evidence once and shares it with the boardroom. That keeps the rest of the team grounded without repeating expensive work.",
  ],
  [
    "Stage 7",
    "Dynamic Agent Selection",
    "The coordinator chooses relevant specialists based on the idea. A fintech concept, a healthcare tool, and a developer product do not need the same boardroom.",
  ],
  [
    "Stage 8",
    "Persistent Sessions",
    "The blueprint is not a one-shot answer. Sessions allow the idea to evolve as the founder clarifies the market, scope, and technical plan.",
  ],
  [
    "Stage 9",
    "Cookie + SQLite Separation",
    "A browser cookie keeps the session identity lightweight. SQLite stores the persistent conversation and blueprint state on the backend.",
  ],
  [
    "Stage 10",
    "SSE Streaming",
    "Streaming turns the boardroom into a live product experience. Users can watch the system reason, debate, and converge instead of waiting for a silent final report.",
  ],
];

const decisions = [
  [
    "CAMEL to Custom Orchestration",
    "The team moved from a general framework to a controlled agent workflow shaped around startup planning.",
  ],
  [
    "Many Browsers to One Research Agent",
    "Shared research reduced duplicated browsing, repeated evidence gathering, and unnecessary token usage.",
  ],
  [
    "Fixed Team to Dynamic Agent Selection",
    "The coordinator picks specialists based on the input idea, keeping the boardroom focused.",
  ],
  [
    "One-time Output to Persistent Blueprint",
    "Sessions let the blueprint improve over time instead of disappearing after one generation.",
  ],
];

const architecturePoints = [
  "Frontend UI",
  "Alibaba Cloud ECS Backend",
  "Session Manager",
  "Agent Engine",
  "Qwen / DashScope API",
];

const proofLinks = [
  "View Alibaba Cloud proof file",
  "View backend deployment code",
  "View GitHub repository",
];

const chips = [
  "MVP Scope",
  "Business Model",
  "Technical Architecture",
  "Risk Assessment",
  "Roadmap",
  "Final Recommendation",
];

const qwenEnvLines = [
  "DASHSCOPE_API_KEY=your_qwen_cloud_api_key",
  "QWEN_MODEL=qwen-plus",
  "DASHSCOPE_BASE_URL=https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
];

function WaveCode({ lines }) {
  let charIndex = 0;

  return (
    <code>
      {lines.map((line, lineIndex) => (
        <React.Fragment key={line}>
          {line.split("").map((char) => {
            const delay = `${(charIndex++ % 48) * 0.045}s`;
            return (
              <span className="code-char" style={{ "--delay": delay }} key={`${line}-${charIndex}`}>
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
          {lineIndex < lines.length - 1 ? <br /> : null}
        </React.Fragment>
      ))}
    </code>
  );
}

const teamProfiles = [
  {
    name: "Ethan Lim",
    links: [
      ["GitHub", "github.com/ETHAN071104"],
      ["Email", "ethanlimyk1104@gmail.com"],
      ["LinkedIn", "linkedin.com/in/ethan-lim-462a833bb"],
    ],
  },
  {
    name: "Tham Kai Le",
    links: [
      ["GitHub", "github.com/thamkaile"],
      ["Email", "thamkaile2007@gmail.com"],
      ["LinkedIn", "linkedin.com/in/tham-kai-le-61b60522a"],
    ],
  },
  {
    name: "Joseph Chong",
    links: [
      ["GitHub", "github.com/CryToSky1324"],
      ["Email", "joseph2020chong@gmail.com"],
      ["LinkedIn", "linkedin.com/in/joseph-chong-763271400"],
    ],
  },
];

function App() {
  return (
    <main id="top">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Society Agent home">
          <span>SA</span>
          Society Agent
        </a>
        <div className="nav-links">
          <a href="#overview">Overview</a>
          <a href="#architecture">Architecture</a>
          <a href="#qwen">Qwen</a>
          <a href="#proof">Proof</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="mandatory-note">
            This blog post was created for the purpose of entering the Global AI Hackathon Series with Qwen Cloud.
          </div>
          <h1>Building Society Agent with Qwen Cloud</h1>
          <p className="hero-subtitle">
            From failed agent workflows to a real multi-agent startup boardroom.
          </p>
          <p className="hero-description">
            Society Agent turns a raw business idea into an evolving MVP blueprint through a team of specialized agents that research, debate, negotiate, and generate a structured startup plan.
          </p>
          <div className="badge-row">
            {badges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>
          <div className="hero-actions">
            <a className="button primary" href="https://github.com/ETHAN071104/Global_AI_Hackathon_Series_with_Qwen_Cloud" target="_blank" rel="noreferrer">View GitHub</a>
            <a className="button secondary" href="https://youtu.be/T0uCJFSE5k8" target="_blank" rel="noreferrer">Watch Demo</a>
          </div>
        </div>
        <ScreenshotCard image={images.landing} className="hero-shot" />
      </section>

      <section className="proof-strip" aria-label="Hackathon proof strip">
        <ProofCard title="Track" value="Track 3: Agent Society" text="Multi-agent collaboration system." />
        <ProofCard title="Model Layer" value="Qwen Cloud" text="DashScope OpenAI-compatible API." />
        <ProofCard title="Backend" value="Alibaba Cloud ECS" text="FastAPI backend deployment." />
        <ProofCard title="Artifact" value="MVP Blueprint" text="Strategy, architecture, roadmap, risks." />
      </section>

      <section id="overview" className="section two-column">
        <div>
          <SectionHeader title="One raw idea becomes an agent-run decision room.">
            The product behaves less like a chatbot and more like a focused startup boardroom.
          </SectionHeader>
          <div className="overview-grid">
            {overview.map((item) => (
              <article className="number-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
        <ScreenshotCard image={images.studioInput} />
      </section>

      <section className="section agent-showcase">
        <SectionHeader title="A startup boardroom powered by specialized agents." />
        <div className="agent-grid">
          <article className="root-card">
            <span>ROOT COORDINATOR</span>
            <h3>One idea becomes a structured agent workflow.</h3>
            <p>
              The coordinator breaks the raw startup idea into research, product, technical, financial, UX, marketing, risk, and scope tasks.
            </p>
            <strong>10 specialized agents.</strong>
          </article>
          <div className="agent-card-grid">
            {agentCards.map(([title, text]) => (
              <article className="agent-card" key={title}>
                <span>{title}</span>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <ScreenshotCard image={images.agentStreaming} className="wide-shot" />
        </div>
      </section>

      <section id="architecture" className="section">
        <SectionHeader title="How the frontend, Alibaba Cloud backend, Qwen API, and agent engine connect." />
        <ScreenshotCard image={images.architecture} className="architecture-shot" contain />
        <div className="point-grid">
          {architecturePoints.map((point) => (
            <span key={point}>{point}</span>
          ))}
        </div>
      </section>

      <section className="section timeline-section">
        <SectionHeader title="Every wrong turn shaped the final architecture." />
        <div className="timeline">
          {timeline.map(([stage, title, text]) => (
            <TimelineItem key={stage} stage={stage} title={title}>
              {text}
            </TimelineItem>
          ))}
        </div>
      </section>

      <section className="section decisions-section">
        <SectionHeader title="Engineering decisions that made the system practical." />
        <div className="decision-grid">
          {decisions.map(([title, text]) => (
            <DecisionCard key={title} title={title}>{text}</DecisionCard>
          ))}
          <MetricCard
            change="-90%"
            label="Token Consumption"
            before="800,000+ tokens"
            after="80,000-200,000 tokens"
            caption="Up to 90% token reduction from shared research and dynamic routing; the measured range is about 75-90% depending on idea complexity."
          />
        </div>
      </section>

      <section id="qwen" className="section two-column qwen-section">
        <div>
          <SectionHeader title="How Qwen powers the agent society.">
            Qwen is the reasoning layer for the Root Coordinator, specialist agents, debate engine, and blueprint generator.
          </SectionHeader>
          <div className="flow">
            {["Agent Task", "Context Builder", "DashScope / Qwen API", "Agent Response", "Debate State Update"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <pre className="code-block"><WaveCode lines={qwenEnvLines} /></pre>
        </div>
        <ScreenshotCard image={images.qwenConfig} />
      </section>

      <section id="proof" className="section proof-section">
        <SectionHeader title="Backend running on Alibaba Cloud ECS.">
          The FastAPI backend is deployed on Alibaba Cloud ECS and exposes the API layer used by the frontend.
        </SectionHeader>
        <div className="two-column">
          <div className="proof-stack">
            <ProofCard title="Backend Platform" value="Alibaba Cloud ECS" text="Cloud server deployment for the backend." />
            <ProofCard title="Server Runtime" value="FastAPI" text="Python API layer for sessions and agent runs." />
            <ProofCard title="Streaming" value="SSE over HTTPS" text="Live agent updates from the backend to the frontend." />
            <ProofCard title="Session Storage" value="SQLite + Cookie Session ID" text="Persistent session state with a lightweight client identifier." />
          </div>
          <ScreenshotCard image={images.alibabaProof} />
        </div>
      </section>

      <section className="section final-output">
        <div>
          <SectionHeader title="Blueprint, not transcript.">
            Society Agent packages the debate into an actionable startup blueprint.
          </SectionHeader>
          <div className="chip-row">
            {chips.map((chip) => (
              <Badge key={chip}>{chip}</Badge>
            ))}
          </div>
        </div>
        <ScreenshotCard image={images.blueprintOutput} />
      </section>

      <section className="reflection section">
        <div>
          <SectionHeader title="The project was built by removing what did not need to exist.">
            The biggest lesson was that multi-agent systems are not improved by simply adding more agents. They improve when the model is placed inside a controlled workflow.
          </SectionHeader>
          <blockquote className="quote-reveal">
            <span>
              “The project wasn’t built by adding more features. It was built by repeatedly asking: Do we actually need this?”
            </span>
          </blockquote>
          <div className="hero-actions">
            <a id="github" className="button primary" href="https://github.com/ETHAN071104/Global_AI_Hackathon_Series_with_Qwen_Cloud" target="_blank" rel="noreferrer">View GitHub</a>
            <a id="demo" className="button secondary" href="https://youtu.be/T0uCJFSE5k8" target="_blank" rel="noreferrer">Watch Demo</a>
            <a className="button secondary" href="#top">Return to Top</a>
          </div>
        </div>
        <ScreenshotCard image={images.githubRepo} />
      </section>

      <footer className="about-footer">
        <div className="about-copy">
          <span>About Us</span>
          <h2>The people behind Society Agent.</h2>
          <p>
            Built for the Global AI Hackathon Series with Qwen Cloud. Submitted under Track 3: Agent Society.
          </p>
        </div>
        <div className="profile-grid">
          {teamProfiles.map((profile) => (
            <article className="profile-card" key={profile.name}>
              <div>
                <h3>{profile.name}</h3>
                <dl className="profile-links">
                  {profile.links.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
