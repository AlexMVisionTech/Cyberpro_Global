import { FormEvent, useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import type { ChartConfiguration } from "chart.js";

type Menu = { label: string; href: string; desc?: string };

const menus: Record<string, Menu[]> = {
  Solutions: [
    {
      label: "Cybersecurity Solutions",
      href: "/cybersecurity",
      desc: "Protect critical systems and digital assets.",
    },
    {
      label: "Enterprise Security",
      href: "/information-security",
      desc: "Security management built for complexity.",
    },
    {
      label: "Cloud Security",
      href: "/cloud-infrastructure",
      desc: "Secure cloud and modern infrastructure.",
    },
    { label: "AI Security", href: "/ai-data", desc: "Adopt intelligent systems with confidence." },
    {
      label: "Data Protection",
      href: "/information-security",
      desc: "Privacy, governance and data assurance.",
    },
    {
      label: "Digital Resilience",
      href: "/secure-operations",
      desc: "Prepare, respond and recover.",
    },
  ],
  Services: [
    { label: "Cybersecurity Consulting", href: "/cybersecurity" },
    { label: "Governance, Risk & Compliance", href: "/grc" },
    { label: "Security Architecture", href: "/security-architecture" },
    { label: "Digital Forensics", href: "/digital-forensics" },
    { label: "Security Operations", href: "/secure-operations" },
    { label: "Software Engineering", href: "/software-engineering" },
    { label: "Cloud & Infrastructure", href: "/cloud-infrastructure" },
    { label: "AI & Data Solutions", href: "/ai-data" },
  ],
  Industries: [
    { label: "Government & Public Sector", href: "/industries#government" },
    { label: "Financial Services", href: "/industries#finance" },
    { label: "Education", href: "/industries#education" },
    { label: "Healthcare", href: "/industries#healthcare" },
    { label: "Telecommunications", href: "/industries#telecommunications" },
    { label: "Enterprise & SMEs", href: "/industries#enterprise" },
    {
      label: "SACCO GRC Intelligence",
      href: "/sacco-grc",
      desc: "GRC strategy & compliance for Kenyan SACCOs.",
    },
    { label: "Critical Infrastructure", href: "/industries#infrastructure" },
  ],
  "Research & Innovation": [
    { label: "Research Centre", href: "/research" },
    { label: "Cybersecurity Research", href: "/research#cybersecurity" },
    { label: "AI & Emerging Technologies", href: "/research#ai" },
    { label: "Publications", href: "/insights" },
    { label: "Innovation Projects", href: "/research#innovation" },
    { label: "Partnerships", href: "/partnerships" },
  ],
  Academy: [
    { label: "About the Academy", href: "/academy" },
    { label: "Training Programmes", href: "https://cyberproglobal.com/programs" },
    {
      label: "Professional Certifications",
      href: "https://cyberpro.global/course/index.php?categoryid=2",
    },
    { label: "Virtual Labs", href: "https://cyberproglobal.com/cyber-labs" },
    { label: "Corporate Training", href: "https://cyberproglobal.com/corporate" },
    { label: "Admissions", href: "https://cyberproglobal.com/admissions" },
  ],
  "About Us": [
    { label: "Company Overview", href: "/company" },
    { label: "Our Mission and Vision", href: "/company#mission" },
    { label: "Our Partners", href: "/partnerships" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

type SolutionIcon = "shield" | "layers" | "cpu" | "cloud" | "flask" | "cap";

const solutions: { n: string; icon: SolutionIcon; title: string; text: string; href: string }[] = [
  {
    n: "01",
    icon: "shield",
    title: "Cybersecurity & Enterprise Security",
    text: "Protect systems, identities and information with security strategies designed around your mission.",
    href: "/cybersecurity",
  },
  {
    n: "02",
    icon: "layers",
    title: "Technology & Digital Transformation",
    text: "Modernize operations through secure software, resilient infrastructure and thoughtful technology strategy.",
    href: "/technology",
  },
  {
    n: "03",
    icon: "cpu",
    title: "Artificial Intelligence & Data",
    text: "Turn data and AI into responsible, secure and measurable business capability.",
    href: "/ai-data",
  },
  {
    n: "04",
    icon: "cloud",
    title: "Cloud & Infrastructure",
    text: "Build scalable digital foundations engineered for availability, security and performance.",
    href: "/cloud-infrastructure",
  },
  {
    n: "05",
    icon: "flask",
    title: "Research & Innovation",
    text: "Applied research addressing cybersecurity, AI assurance and emerging technology challenges.",
    href: "/research",
  },
  {
    n: "06",
    icon: "cap",
    title: "Professional Development",
    text: "Develop practical expertise through the Cyberpro Global Academy.",
    href: "/academy",
  },
];

const principles = [
  {
    title: "Security-first approach",
    text: "Security is designed in, not bolted on—across every system, process and decision.",
  },
  {
    title: "Research-driven innovation",
    text: "Applied research keeps our practice ahead of emerging threats and technology shifts.",
  },
  {
    title: "Global expertise, local understanding",
    text: "International standards delivered with deep regional and sector context.",
  },
  {
    title: "Partnership beyond the project",
    text: "We build long-term organizational capability, not dependency.",
  },
];

const testimonials = [
  {
    initials: "KO",
    name: "Kevin Omondi",
    role: "SOC Analyst at Safaricom",
    quote:
      "The hands-on sandbox labs at Cyberpro Global were a game-changer. I transitioned from IT helpdesk to a SOC Analyst role within 6 months.",
  },
  {
    initials: "AM",
    name: "Amina M.",
    role: "AI Engineer at Microsoft",
    quote:
      "The curriculum offered the perfect balance of statistical theory and model deployment pipelines. Exactly what I needed to upskill.",
  },
  {
    initials: "JN",
    name: "Joseph Njuguna",
    role: "Cloud Specialist at KCB Bank",
    quote:
      "The AWS certification preparation sessions helped me pass on my first attempt. The lab simulation was extremely close to real-world production.",
  },
];

const marqueeItems = [
  "Cybersecurity",
  "Governance, Risk & Compliance",
  "Digital Forensics",
  "Cloud Security",
  "AI Assurance",
  "Secure Operations",
  "Software Engineering",
  "Professional Development",
];

const pageData: Record<string, { eyebrow: string; title: string; intro: string; items: string[] }> =
  {
    "/company": {
      eyebrow: "About Cyberpro Global",
      title: "Technology. Security. Resilience.",
      intro:
        "Technology is developing at an exponential rate, yet practical education remains isolated. Cyberpro Global bridges this divide — an integrated cybersecurity, technology, research and professional development organization with African roots and global ambitions.",
      items: [
        "Security-first thinking",
        "Engineering excellence",
        "Research-led innovation",
        "Long-term partnership",
      ],
    },
    "/cybersecurity": {
      eyebrow: "Cybersecurity Solutions",
      title: "Security engineered around your organization.",
      intro:
        "We help leaders understand risk, strengthen their security posture and build resilience across people, process and technology.",
      items: [
        "Security assessments",
        "Enterprise security",
        "Data protection & privacy",
        "Incident preparedness",
      ],
    },
    "/grc": {
      eyebrow: "Governance, Risk & Compliance",
      title: "Turn complex obligations into confident decisions.",
      intro:
        "Connect governance, enterprise risk and compliance requirements to a practical security programme that supports your mission.",
      items: [
        "Risk assessment",
        "Policy & governance",
        "Compliance readiness",
        "Business continuity",
      ],
    },
    "/information-security": {
      eyebrow: "Information Security Management",
      title: "A stronger operating model for security.",
      intro:
        "Build and mature an information security programme aligned to business priorities, risk and recognized good practice.",
      items: ["Security strategy", "ISMS advisory", "Control frameworks", "Security awareness"],
    },
    "/security-architecture": {
      eyebrow: "Security Architecture",
      title: "Secure by design. Resilient by default.",
      intro:
        "Embed security into systems, networks and transformation programmes before risk becomes operational reality.",
      items: [
        "Architecture reviews",
        "Zero trust principles",
        "Cloud security design",
        "Secure integration",
      ],
    },
    "/digital-forensics": {
      eyebrow: "Digital Forensics",
      title: "Find the facts. Protect what comes next.",
      intro:
        "Support investigations and incident response with methodical digital evidence handling, analysis and clear executive reporting.",
      items: [
        "Digital investigations",
        "Evidence preservation",
        "Incident analysis",
        "Forensic readiness",
      ],
    },
    "/secure-operations": {
      eyebrow: "Secure Operations",
      title: "Prepared before the threat arrives.",
      intro:
        "Improve detection, response and recovery through security operations designed around your environment and risk profile.",
      items: ["SOC advisory", "Incident response", "Threat monitoring", "Resilience planning"],
    },
    "/technology": {
      eyebrow: "Technology & Digital Transformation",
      title: "Modernize with security built in.",
      intro:
        "We combine strategy, architecture and engineering to help organizations move from ambition to reliable digital capability.",
      items: [
        "Technology strategy",
        "Systems integration",
        "Digital transformation",
        "Infrastructure management",
      ],
    },
    "/software-engineering": {
      eyebrow: "Software Engineering",
      title: "Build dependable digital products.",
      intro:
        "Design and engineer secure applications and platforms that solve real operational challenges and scale with your organization.",
      items: [
        "Product engineering",
        "Secure development",
        "Application modernization",
        "Quality engineering",
      ],
    },
    "/cloud-infrastructure": {
      eyebrow: "Cloud & Infrastructure",
      title: "A resilient foundation for digital progress.",
      intro:
        "Architect, secure and optimize cloud and enterprise infrastructure for performance, continuity and sustainable growth.",
      items: [
        "Cloud architecture",
        "Infrastructure security",
        "Migration advisory",
        "IT operations",
      ],
    },
    "/ai-data": {
      eyebrow: "Artificial Intelligence & Data",
      title: "Intelligence you can trust.",
      intro:
        "Use AI, analytics and automation responsibly—with governance, security and business value designed in from the start.",
      items: [
        "AI integration",
        "Data science & analytics",
        "Intelligent automation",
        "Responsible AI",
      ],
    },
    "/research": {
      eyebrow: "Research & Innovation",
      title: "Researching tomorrow. Building today.",
      intro:
        "Interdisciplinary teams working on problems that matter to Africa and the world — applied research in cybersecurity, AI safety and critical infrastructure protection, published across journals and conferences.",
      items: [
        "Applied Cyber Defense",
        "AI Security & Trust",
        "Critical Infrastructure Resilience",
        "Peer-reviewed publications",
      ],
    },
    "/industries": {
      eyebrow: "Industries",
      title: "Expertise shaped around your operating reality.",
      intro:
        "Different sectors face different risks. We connect sector understanding with cybersecurity, engineering and resilience expertise.",
      items: ["Government", "Financial services", "Education & healthcare", "Telecommunications"],
    },
    "/academy": {
      eyebrow: "Cyberpro Global Academy",
      title: "Where defenders are built.",
      intro:
        "The Academy trains professionals in live-fire labs, certification-aligned programmes and real-world career support — from first login to first day on the job. New cohorts begin every month across full-time, part-time and self-paced formats.",
      items: [
        "Live-fire virtual labs",
        "Certification-aligned programmes",
        "Monthly cohort intakes",
        "Career support & mentorship",
      ],
    },
    "/insights": {
      eyebrow: "Insights & Publications",
      title: "Ideas for a more secure digital future.",
      intro:
        "Security research, technical guides, student stories, and career advice from across Cyberpro Global.",
      items: ["Cybersecurity research", "Technical guides", "Student stories", "Career advice"],
    },
    "/partnerships": {
      eyebrow: "Partnerships",
      title: "Stronger together. Securing digital progress.",
      intro:
        "Run student cohorts, embed certification-aligned curriculum, develop faculty, and give your institution reserved access to virtual cyber labs — a structured, four-stage partnership piloted before it scales.",
      items: [
        "Student cohorts",
        "Curriculum integration",
        "Faculty development",
        "Reserved lab access",
      ],
    },
    "/careers": {
      eyebrow: "Careers",
      title: "Do work that strengthens digital futures.",
      intro:
        "Join a community of learners, partners, and researchers building Africa's digital resilience together — community, curiosity, and craft.",
      items: ["Cybersecurity", "Engineering", "Research", "Professional education"],
    },
  };

/* ---------- primitives ---------- */

function Arrow() {
  return (
    <svg className="arr" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2 10L10 2M10 2H3.5M10 2v6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 9.5l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const iconPaths: Record<string, React.ReactNode> = {
  shield: (
    <>
      <path d="M12 3l7.5 3v5.2c0 4.6-3.1 8.3-7.5 9.8-4.4-1.5-7.5-5.2-7.5-9.8V6l7.5-3z" />
      <path d="M8.8 11.6l2.3 2.3 4.3-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" strokeLinejoin="round" />
      <path d="M3 13l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 17.5l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  cpu: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" />
      <path
        d="M9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5"
        strokeLinecap="round"
      />
    </>
  ),
  cloud: <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" strokeLinejoin="round" />,
  flask: (
    <>
      <path d="M10 2.5h4" strokeLinecap="round" />
      <path
        d="M10.5 2.5v6.2L4.8 18a2.2 2.2 0 0 0 1.95 3.2h10.5A2.2 2.2 0 0 0 19.2 18l-5.7-9.3V2.5"
        strokeLinejoin="round"
      />
      <path d="M7.5 14.5h9" strokeLinecap="round" />
    </>
  ),
  cap: (
    <>
      <path d="M2.5 9.5L12 4.5l9.5 5-9.5 5-9.5-5z" strokeLinejoin="round" />
      <path d="M6.5 11.8v4.2c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2" strokeLinecap="round" />
      <path d="M21.5 9.5v5.5" strokeLinecap="round" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  phone: (
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
};

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal${inView ? " in" : ""}${className ? ` ${className}` : ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function Link({
  href,
  children,
  className = "",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");
  const hashOnly = href.startsWith("#");
  return (
    <a
      href={href}
      className={className}
      target={external && href.startsWith("http") ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={(e) => {
        onClick?.();
        if (hashOnly) return;
        if (!external) {
          e.preventDefault();
          window.history.pushState({}, "", href);
          window.dispatchEvent(new PopStateEvent("popstate"));
          const hashIndex = href.indexOf("#");
          if (hashIndex > -1) {
            const id = href.slice(hashIndex + 1);
            window.setTimeout(() => {
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }, 60);
          }
        }
      }}
    >
      {children}
    </a>
  );
}

/* ---------- hero visual pieces ---------- */

function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={i}>
            {item}
            <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function Radar() {
  return (
    <div className="radar" aria-hidden="true">
      <span className="radar-ring r1"></span>
      <span className="radar-ring r2"></span>
      <span className="radar-sweep"></span>
      <span className="blip b1"></span>
      <span className="blip b2"></span>
      <span className="blip b3"></span>
      <div className="radar-core">
        <Icon name="shield" />
      </div>
    </div>
  );
}

function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <span className="orbit-ring o1"></span>
      <span className="orbit-ring o2"></span>
      <span className="orbit-dot d1"></span>
      <span className="orbit-dot d2"></span>
      <div className="orbit-core">
        <Icon name="shield" />
      </div>
    </div>
  );
}

/* ---------- header / footer ---------- */

function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={`header-wrap${scrolled ? " scrolled" : ""}`}>
      <div className="brand-strip" aria-hidden="true"></div>
      <header className="header">
        <Link href="/" className="brand" onClick={() => setMobile(false)}>
          <img src="/assets/logo.jpg" alt="Cyberpro Global" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {Object.keys(menus).map((name) => (
            <button
              key={name}
              aria-expanded={open === name}
              onClick={() => setOpen(open === name ? null : name)}
            >
              {name}
              <Chevron />
            </button>
          ))}
        </nav>
        <Link href="/contact" className="nav-cta">
          Get in touch <Arrow />
        </Link>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          <i></i>
          <i></i>
        </button>
      </header>
      {open && (
        <div className="mega" onMouseLeave={() => setOpen(null)}>
          <div className="mega-intro">
            <span>Explore</span>
            <h2>{open}</h2>
            <p>
              Discover how Cyberpro Global turns complex technology challenges into secure,
              resilient progress.
            </p>
          </div>
          <div className="mega-links">
            {menus[open].map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(null)}>
                <strong>{item.label}</strong>
                {item.desc && <small>{item.desc}</small>}
                <Arrow />
              </Link>
            ))}
          </div>
          <div className="mega-feature hud">
            <span>Featured</span>
            <h3>Security starts with clarity.</h3>
            <p>Talk with our specialists about your priorities.</p>
            <Link href="/contact">
              Start a conversation <Arrow />
            </Link>
          </div>
        </div>
      )}
      {mobile && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {Object.entries(menus).map(([name, links]) => (
            <details key={name}>
              <summary>{name}</summary>
              {links.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMobile(false)}>
                  {item.label}
                </Link>
              ))}
            </details>
          ))}
          <Link href="/contact" className="button primary" onClick={() => setMobile(false)}>
            Get in touch <Arrow />
          </Link>
        </nav>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/assets/logo.jpg" alt="Cyberpro Global" />
          <p>
            Securing digital futures.
            <br />
            Engineering intelligent solutions.
          </p>
          <span>Nairobi, Kenya · Global outlook</span>
        </div>
        <div>
          <h4>Solutions</h4>
          <Link href="/cybersecurity">Cybersecurity</Link>
          <Link href="/technology">Digital transformation</Link>
          <Link href="/ai-data">AI & data</Link>
          <Link href="/cloud-infrastructure">Cloud & infrastructure</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/company">About us</Link>
          <Link href="/research">Research</Link>
          <Link href="/partnerships">Partnerships</Link>
          <Link href="/careers">Careers</Link>
        </div>
        <div>
          <h4>Academy</h4>
          <Link href="/academy">About the Academy</Link>
          <a href="https://cyberproglobal.com/programs">Programmes</a>
          <a href="https://cyberproglobal.com/admissions">Admissions</a>
          <a href="https://cyberpro.global">Learning portal</a>
        </div>
        <div>
          <h4>Stay informed</h4>
          <p>Monthly insights on cybersecurity trends, new programmes, and career opportunities.</p>
          <Link href="/insights" className="footer-news">
            Explore insights <Arrow />
          </Link>
          <div className="footer-social">
            <a
              href="https://www.linkedin.com/company/cyberpro-company/posts/"
              target="_blank"
              rel="noreferrer"
              aria-label="Cyberpro Global on LinkedIn"
            >
              <Icon name="linkedin" />
            </a>
            <a
              href="https://www.instagram.com/cyberproglobal/"
              target="_blank"
              rel="noreferrer"
              aria-label="Cyberpro Global on Instagram"
            >
              <Icon name="instagram" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © 2026 Cyberpro Global. Cyberpro Global Academy is a division of Cyberpro Global.
        </span>
        <div>
          <a href="https://cyberproglobal.com/privacy">Privacy</a>
          <a href="https://www.linkedin.com/company/cyberpro-company/posts/">LinkedIn</a>
          <a href="https://www.instagram.com/cyberproglobal/">Instagram</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- home ---------- */

function Home() {
  const [active, setActive] = useState(0);
  const industries = [
    "Government",
    "Financial services",
    "Education",
    "Healthcare",
    "Telecommunications",
    "Enterprise & SMEs",
  ];
  const industryCopy = [
    "Protect public services, sensitive information and critical national infrastructure.",
    "Strengthen digital trust, manage regulatory risk and build operational resilience.",
    "Secure learning environments while enabling accessible digital education.",
    "Protect sensitive health data and the systems that support quality care.",
    "Secure connected infrastructure and the services communities depend on.",
    "Scale securely with practical technology and risk strategies built for growth.",
  ];
  return (
    <main>
      <section className="hero">
        <img src="/assets/cyberpro-hero.png" alt="" className="hero-image" />
        <div className="hero-grid" aria-hidden="true"></div>
        <div className="hero-content">
          <span className="eyebrow light">Technology · Security · Resilience</span>
          <h1>
            Securing the future.
            <br />
            <em>Empowering transformation.</em>
          </h1>
          <p>
            Integrated cybersecurity, technology and AI solutions that help organizations protect
            digital assets, innovate with confidence and build lasting resilience.
          </p>
          <div className="actions">
            <Link href="#solutions" className="button primary">
              Explore our solutions <Arrow />
            </Link>
            <Link href="/contact" className="text-link light">
              Talk to our experts <Arrow />
            </Link>
          </div>
        </div>
        <div className="hero-index">
          <span>Global expertise</span>
          <span>African perspective</span>
          <span>Security by design</span>
        </div>
      </section>

      <Marquee />

      <section className="intro section" id="intro">
        <Reveal>
          <span className="eyebrow">Cyberpro Global</span>
          <h2>
            Beyond security.
            <br />
            Building digital <em>resilience.</em>
          </h2>
        </Reveal>
        <div>
          <Reveal>
            <p className="lead">
              We bring cybersecurity, technology engineering, applied research and professional
              development together in one integrated organization.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p>
              From strategy to implementation, we help leaders navigate complexity, modernize
              responsibly and strengthen the systems their organizations depend on.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Link href="/company" className="text-link">
              Discover our company <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="solutions section" id="solutions">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">Our capabilities</span>
            <h2>
              Comprehensive solutions
              <br />
              for a <em>connected world.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p>One partner across security, technology and transformation.</p>
          </Reveal>
        </div>
        <Reveal className="solution-list" delay={120}>
          {solutions.map((s) => (
            <Link href={s.href} key={s.n} className="solution-row">
              <span className="solution-num">{s.n}</span>
              <span className="solution-icon">
                <Icon name={s.icon} />
              </span>
              <span className="solution-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </span>
              <b className="solution-arrow">
                <Arrow />
              </b>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="why dark-section section">
        <div className="why-grid">
          <div className="why-copy">
            <Reveal>
              <span className="eyebrow light">Why Cyberpro Global</span>
              <h2>
                Expertise that secures.
                <br />
                <em>Innovation</em> that transforms.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p>
                We see the whole system—technology, risk, people and possibility. That integrated
                view helps organizations make stronger decisions and build capability that lasts.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <Link href="/company" className="text-link light">
                How we work <Arrow />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={200} className="why-visual">
            <Radar />
          </Reveal>
        </div>
        <Reveal className="principles" delay={100}>
          {principles.map((item, i) => (
            <article className="principle" key={item.title}>
              <span className="mono-num">0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="industries section">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">Industries</span>
            <h2>
              Context changes <em>everything.</em>
            </h2>
          </Reveal>
        </div>
        <Reveal className="industry-ui">
          <div className="industry-tabs" role="tablist">
            {industries.map((item, i) => (
              <button
                role="tab"
                aria-selected={active === i}
                key={item}
                onClick={() => setActive(i)}
              >
                <span>0{i + 1}</span>
                {item}
              </button>
            ))}
          </div>
          <div className="industry-panel hud">
            <span className="signal" aria-hidden="true"></span>
            <small>Sector focus / 0{active + 1}</small>
            <h3>{industries[active]}</h3>
            <p>{industryCopy[active]}</p>
            <Link
              href={`/industries#${industries[active].toLowerCase().replace(/ /g, "-")}`}
              className="text-link light"
            >
              Explore sector expertise <Arrow />
            </Link>
            {active === 5 && (
              <Link href="/sacco-grc" className="text-link light grc-panel-link">
                SACCO GRC Intelligence <Arrow />
              </Link>
            )}
          </div>
        </Reveal>
      </section>

      <section className="research dark-section section">
        <div className="research-visual">
          <Orbit />
          <small>Cyber defense / AI assurance / Resilience</small>
        </div>
        <div className="research-copy">
          <Reveal>
            <span className="eyebrow light">Research &amp; Innovation</span>
            <h2>
              Researching tomorrow.
              <br />
              Building <em>today.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p>
              Interdisciplinary teams working on problems that matter to Africa and the world —
              applied research in cybersecurity, AI safety and critical infrastructure protection,
              published across journals and conferences.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="research-clusters">
              <span>Applied Cyber Defense</span>
              <span>AI Security &amp; Trust</span>
              <span>Critical Infrastructure Resilience</span>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <Link href="/research" className="button white">
              Enter the Research Centre <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="academy section">
        <Reveal>
          <div className="academy-mark" aria-hidden="true">
            CP<span>/A</span>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="eyebrow">Cyberpro Global Academy</span>
            <h2>
              Where defenders <em>are built.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p>
              The Academy trains professionals in live-fire labs, certification-aligned programmes
              and real-world career support — from first login to first day on the job. Cohorts
              begin every month across full-time, part-time and self-paced formats.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="academy-points">
              <span>Live-fire virtual labs</span>
              <span>Certification-aligned programmes</span>
              <span>Monthly cohort intakes</span>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <Link href="/academy" className="button dark">
              Explore the Academy <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="testimonials section">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">Alumni success stories</span>
            <h2>
              Careers built on <em>Cyberpro.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p>
              From first certificate to specialist practice — professionals who grew their careers
              with Cyberpro.
            </p>
          </Reveal>
        </div>
        <Reveal className="testimonial-grid" delay={120}>
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.name}>
              <div className="testimonial-header">
                <div className="testimonial-avatar">{t.initials}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-stars" aria-label="Five star rating">
                ★★★★★
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="insights section">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">Research &amp; publications</span>
            <h2>
              Selected <em>publications.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="heading-link">
            <Link href="/insights" className="text-link">
              View all insights <Arrow />
            </Link>
          </Reveal>
        </div>
        <Reveal className="insight-grid" delay={120}>
          <article className="featured-insight">
            <span>Journal · Research brief</span>
            <h3>Practical Approaches to Cyber Resilience in Emerging Digital Economies</h3>
            <p>
              Cyberpro Research Group — peer-reviewed research from our faculty across journals and
              conferences.
            </p>
            <Link href="/research">
              Read publication <Arrow />
            </Link>
          </article>
          <article>
            <span>Conference paper</span>
            <h3>Evaluating Adversarial Risks in Deployed Machine Learning Systems</h3>
            <Link href="/insights">
              Explore topic <Arrow />
            </Link>
          </article>
          <article>
            <span>Technical paper</span>
            <h3>Incident Response Readiness for Critical Service Providers</h3>
            <Link href="/insights">
              Explore topic <Arrow />
            </Link>
          </article>
        </Reveal>
      </section>

      <section className="partners section">
        <div>
          <Reveal>
            <span className="eyebrow">Partnerships</span>
            <h2>
              Stronger together.
              <br />
              Securing digital <em>progress.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p>
              45+ partner organizations — employers, universities and governments — collaborating on
              applied research, workforce development and technology initiatives.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Link href="/partnerships" className="text-link">
              Partner with Cyberpro Global <Arrow />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={200} className="partner-logos">
          <img src="/assets/UoN_Logo.png" alt="University of Nairobi" />
          <img src="/assets/mmulogo1.png" alt="Multimedia University of Kenya" />
          <img src="/assets/daystar-logo.png" alt="Daystar University" />
          <img src="/assets/uok-logo.png" alt="University of Kigali" />
          <img src="/assets/ksg-logo.png" alt="Kenya School of Government" />
          <img src="/assets/ictalogo.png" alt="ICT Authority" />
          <img
            src="/assets/fd2b085c-c21b-408d-9439-e2531bb5e66a.png"
            alt="Cybersecurity institutional partner"
          />
        </Reveal>
      </section>

      <Cta />
    </main>
  );
}

/* ---------- shared cta ---------- */

function Cta() {
  return (
    <section className="final-cta">
      <Reveal>
        <span className="eyebrow light">Start a conversation</span>
      </Reveal>
      <Reveal delay={80}>
        <h2>
          Let&rsquo;s build a <em>more secure</em> digital future.
        </h2>
      </Reveal>
      <Reveal delay={160}>
        <p>
          Strengthening security, modernizing infrastructure or exploring intelligent technologies?
          Cyberpro Global is ready to work with you.
        </p>
      </Reveal>
      <Reveal delay={240}>
        <div className="actions">
          <Link href="/contact" className="button primary">
            Talk to our team <Arrow />
          </Link>
          <Link href="/cybersecurity" className="text-link light">
            Explore our services <Arrow />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- contact ---------- */

function Contact() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Corporate enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nOrganization: ${data.get("organization")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:corporate@cyberproglobal.com?subject=${subject}&body=${body}`;
  };
  return (
    <main>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow light">Contact Cyberpro Global</span>
          <h1>Let&rsquo;s solve what matters.</h1>
        </Reveal>
        <Reveal delay={120}>
          <p>
            Tell us about your organization, priorities or technology challenge. Our team will help
            identify the right next step.
          </p>
        </Reveal>
      </section>
      <section className="contact section">
        <div>
          <Reveal>
            <span className="eyebrow">Nairobi · Global outlook</span>
            <h2>Start a conversation.</h2>
          </Reveal>
          <Reveal delay={100}>
            <p>
              APA Arcade, 1st Floor
              <br />
              Argwings Kodhek Road
              <br />
              Nairobi, Kenya
            </p>
          </Reveal>
          <Reveal delay={150}>
            <a href="mailto:corporate@cyberproglobal.com" className="contact-channel">
              <Icon name="mail" />
              corporate@cyberproglobal.com
            </a>
            <a href="tel:+254790030000" className="contact-channel">
              <Icon name="phone" />
              +254 790 030 000
            </a>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <form onSubmit={submit}>
            <label>
              Name
              <input required name="name" autoComplete="name" />
            </label>
            <label>
              Organization
              <input required name="organization" autoComplete="organization" />
            </label>
            <label>
              Work email
              <input required type="email" name="email" autoComplete="email" />
            </label>
            <label>
              How can we help?<textarea required name="message" rows={5}></textarea>
            </label>
            <button className="button primary">
              Send enquiry <Arrow />
            </button>
            <small>
              This form opens your email client; no information is stored on this website.
            </small>
          </form>
        </Reveal>
      </section>
    </main>
  );
}

/* ---------- SACCO GRC intelligence page ---------- */

function wrapLabel(str: string, maxLen = 16): string | string[] {
  if (str.length <= maxLen) return str;
  const words = str.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  words.forEach((word) => {
    if ((currentLine + " " + word).trim().length > maxLen) {
      if (currentLine) lines.push(currentLine.trim());
      currentLine = word;
    } else {
      currentLine += (currentLine ? " " : "") + word;
    }
  });
  if (currentLine) lines.push(currentLine.trim());
  return lines;
}

const chartTickColor = "#94a3b8";
const chartGridColor = "#334155";

const kusscoChart: ChartConfiguration = {
  type: "bar",
  data: {
    labels: [
      "Kimisitu SACCO Loss",
      "Stima SACCO Exposure",
      "LSK SACCO Loss",
      "Mhasibu SACCO Exposure",
    ].map((l) => wrapLabel(l)),
    datasets: [
      {
        label: "Write-off Exposure (KSh Millions)",
        data: [353.95, 108.0, 61.4, 13.0],
        backgroundColor: ["#f43f5e", "#fb7185", "#fda4af", "#fecdd3"],
        borderRadius: 6,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: chartTickColor, font: { size: 10 } }, grid: { display: false } },
      y: {
        ticks: { color: chartTickColor, font: { size: 10 } },
        grid: { color: chartGridColor },
        title: { display: true, text: "KSh Millions", color: chartTickColor, font: { size: 11 } },
      },
    },
  },
};

const partnerChart: ChartConfiguration = {
  type: "bar",
  data: {
    labels: ["Small SACCO", "Medium SACCO", "Large Tier-1 SACCO"].map((l) => wrapLabel(l)),
    datasets: [
      { label: "Cygnus Scan Base ($)", data: [5000, 8000, 12500], backgroundColor: "#0891b2" },
      {
        label: "Transaction Monitoring Base ($)",
        data: [20000, 30000, 40000],
        backgroundColor: "#2563eb",
      },
      {
        label: "Partner Rev Share %",
        data: [20, 25, 30],
        backgroundColor: "#10b981",
        yAxisID: "y1",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#cbd5e1", font: { size: 11 } } } },
    scales: {
      x: { ticks: { color: chartTickColor, font: { size: 10 } }, grid: { display: false } },
      y: {
        position: "left",
        ticks: { color: chartTickColor, font: { size: 10 } },
        grid: { color: chartGridColor },
        title: {
          display: true,
          text: "Base License (USD)",
          color: chartTickColor,
          font: { size: 10 },
        },
      },
      y1: {
        position: "right",
        min: 0,
        max: 40,
        ticks: { color: "#10b981", font: { size: 10 } },
        grid: { display: false },
        title: { display: true, text: "Rev Share %", color: "#10b981", font: { size: 10 } },
      },
    },
  },
};

const radarChart: ChartConfiguration = {
  type: "radar",
  data: {
    labels: [
      "Identity Check",
      "Global Watchlists",
      "PEP Screening",
      "Transaction Audit",
      "goAML XML Engine",
      "Continuous Risk",
    ].map((l) => wrapLabel(l)),
    datasets: [
      {
        label: "Static IPRS Gateway",
        data: [95, 10, 10, 5, 0, 10],
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245, 158, 11, 0.2)",
        pointBackgroundColor: "#f59e0b",
      },
      {
        label: "Cygnus Continuous GRC",
        data: [90, 100, 95, 95, 100, 95],
        borderColor: "#06b6d4",
        backgroundColor: "rgba(6, 182, 212, 0.2)",
        pointBackgroundColor: "#06b6d4",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#cbd5e1", font: { size: 11 } } } },
    scales: {
      r: {
        angleLines: { color: chartGridColor },
        grid: { color: chartGridColor },
        pointLabels: { color: chartTickColor, font: { size: 10 } },
        ticks: { display: false, backdropColor: "transparent" },
      },
    },
  },
};

const timeChart: ChartConfiguration = {
  type: "bar",
  data: {
    labels: ["Manual Process with Static IPRS", "Automated Cygnus GRC Workflow"].map((l) =>
      wrapLabel(l),
    ),
    datasets: [
      {
        label: "Filing Preparation Time (Minutes)",
        data: [480, 15],
        backgroundColor: ["#f43f5e", "#10b981"],
        borderRadius: 6,
      },
    ],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        ticks: { color: chartTickColor, font: { size: 10 } },
        grid: { color: chartGridColor },
        title: {
          display: true,
          text: "Time in Minutes",
          color: chartTickColor,
          font: { size: 10 },
        },
      },
      y: { ticks: { color: chartTickColor, font: { size: 10 } }, grid: { display: false } },
    },
  },
};

function ChartCanvas({
  config,
  className = "",
}: {
  config: ChartConfiguration;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chart = new Chart(el, config);
    return () => chart.destroy();
  }, [config]);
  return <canvas ref={ref} className={className} aria-hidden="true"></canvas>;
}

const tierPricing = {
  small: { scan: 5000, tm: 20000, vigilus: 10000, api: 4000, revShare: 0.2, implShare: 0.1 },
  medium: { scan: 8000, tm: 30000, vigilus: 15000, api: 8000, revShare: 0.25, implShare: 0.15 },
  large: { scan: 12500, tm: 40000, vigilus: 25000, api: 15000, revShare: 0.3, implShare: 0.2 },
} as const;

type TierKey = keyof typeof tierPricing;

function GrcCalculator() {
  const [tier, setTier] = useState<TierKey>("medium");
  const [markup, setMarkup] = useState(12);
  const [mods, setMods] = useState({ scan: true, tm: true, vigilus: false, api: true });
  const t = tierPricing[tier];
  const baseSaaS = (mods.scan ? t.scan : 0) + (mods.tm ? t.tm : 0) + (mods.vigilus ? t.vigilus : 0);
  const implCost = mods.api ? t.api : 0;
  const markupAmount = baseSaaS * (markup / 100);
  const totalSaaSClient = baseSaaS + markupAmount;
  const totalContractUSD = totalSaaSClient + implCost;
  const totalContractKES = totalContractUSD * 130;
  const saasCommission = baseSaaS * t.revShare + markupAmount;
  const implCommission = implCost * t.implShare;
  const year1PartnerIncome = saasCommission + implCommission;
  const recurringRenewalUSD = baseSaaS * t.revShare;
  const usd = (n: number) => `$${Math.round(n).toLocaleString()}`;
  return (
    <div className="grc-calc">
      <div className="grc-calc-fields">
        <label className="grc-field">
          <span>Target SACCO Tier</span>
          <select
            className="grc-select"
            value={tier}
            onChange={(e) => setTier(e.target.value as TierKey)}
          >
            <option value="small">Small SACCO (&lt; $50M Assets)</option>
            <option value="medium">Medium SACCO ($50M - $200M Assets)</option>
            <option value="large">Large Tier-1 SACCO (&gt; $200M Assets)</option>
          </select>
        </label>
        <label className="grc-field">
          <span>Partner Markup %</span>
          <input
            className="grc-input"
            type="number"
            value={markup}
            min={0}
            max={15}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setMarkup(Number.isFinite(v) ? v : 0);
            }}
          />
        </label>
      </div>
      <div className="grc-calc-modules">
        <span className="grc-field-label">Selected Product Modules</span>
        <div className="grc-mods">
          <label className="grc-mod">
            <input
              type="checkbox"
              checked={mods.scan}
              onChange={(e) => setMods((m) => ({ ...m, scan: e.target.checked }))}
            />
            <span>Cygnus Scan (AML)</span>
          </label>
          <label className="grc-mod">
            <input
              type="checkbox"
              checked={mods.tm}
              onChange={(e) => setMods((m) => ({ ...m, tm: e.target.checked }))}
            />
            <span>Transaction Monitoring</span>
          </label>
          <label className="grc-mod">
            <input
              type="checkbox"
              checked={mods.vigilus}
              onChange={(e) => setMods((m) => ({ ...m, vigilus: e.target.checked }))}
            />
            <span>Vigilus Platform</span>
          </label>
          <label className="grc-mod">
            <input
              type="checkbox"
              checked={mods.api}
              onChange={(e) => setMods((m) => ({ ...m, api: e.target.checked }))}
            />
            <span>API Core Integration</span>
          </label>
        </div>
      </div>
      <div className="grc-result">
        <div className="grc-row">
          <span>Total Client Annual Value:</span>
          <b>{usd(totalContractUSD)}</b>
        </div>
        <div className="grc-row">
          <span>Approx. Value in KSh (130 KES/USD):</span>
          <b>KSh {Math.round(totalContractKES).toLocaleString()}</b>
        </div>
        <div className="grc-row total">
          <span className="c-emerald">Partner Year-1 Income:</span>
          <b className="c-emerald">{usd(year1PartnerIncome)}</b>
        </div>
        <div className="grc-row sub">
          <span>Annual Recurring Renewal Commission:</span>
          <b className="c-azure">{usd(recurringRenewalUSD)} / yr</b>
        </div>
      </div>
    </div>
  );
}

function SaccoGrcPage() {
  const regulatory = [
    {
      icon: "🏛️",
      title: "SASRA ICT Directives",
      color: "c-azure",
      items: [
        [
          "10% Bank Guarantee:",
          "Fintech vendors managing paybill floats must issue guarantees against loss.",
        ],
        [
          "Personal Officer Liability:",
          "SACCO officers face individual liability for non-compliant vendor contracts.",
        ],
        [
          "24/7 Threat Monitoring:",
          "Mandated monitoring during long holidays and late-night windows.",
        ],
      ],
    },
    {
      icon: "📊",
      title: "FRC goAML Mandates",
      color: "c-blue",
      items: [
        [
          "XML Schema v5.0.2:",
          "Strict 6-level node nesting (Report, Transaction, Party, Account, ID, Address).",
        ],
        ["CTR Threshold:", "Mandatory reporting for transactions ≥ USD 15,000."],
        [
          "Strict STR Timeline:",
          "Mandatory filing within 2 days of suspicion; zero tolerance for formatting errors.",
        ],
      ],
    },
    {
      icon: "⚖️",
      title: "Privacy & Consumer Protection",
      color: "c-emerald",
      items: [
        [
          "ODPC Statutory Fines:",
          "Fines up to KSh 5M for unauthorized data access or ungranted consent.",
        ],
        [
          "Algorithmic Accountability:",
          "FSPs must audit AI credit decision tools for bias before deployment.",
        ],
        [
          "Reversal Burden:",
          "Institutions bear the legal burden to facilitate swift reversal of mistaken transactions.",
        ],
      ],
    },
  ];
  const pipeline = [
    ["1. Raw Transaction", "Ingestion from CBS & Paybill float accounts"],
    ["2. Cygnus Rules", "Flags USD 15K CTR or behavioral anomalies"],
    ["3. Entity Sanitization", "Strips hyphens, formats national IDs to 7/8 digits"],
    ["4. XML Nesting", "Builds 6-tier UNODC v5.0.2 compliant tree"],
    ["5. FRC Gateway", "Direct upload without schema rejections"],
  ];
  return (
    <main className="grc-main">
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow light">
            Enterprise &amp; SMEs · Kenya Financial Sector Intelligence
          </span>
          <h1>
            Navigating digitization, risk &amp; <em>GRC transformation</em> in Kenyan SACCOs.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p>
            As SACCOs expand digital channels, regulatory mandates from SASRA, FRC and ODPC require
            bank-grade governance, immutable surveillance and automated compliance engines.
          </p>
        </Reveal>
      </section>

      <nav className="grc-nav" aria-label="SACCO GRC page sections">
        <a href="#grc-overview">Overview</a>
        <a href="#grc-kussco">KUSSCO Crisis</a>
        <a href="#grc-regulatory">Regulation</a>
        <a href="#grc-revenue">Partner Model</a>
        <a href="#grc-taifa">Taifa Case</a>
        <a href="#grc-compare">Cygnus vs IPRS</a>
      </nav>

      <section className="grc-kpis" id="grc-overview">
        <div className="grc-container grc-stats">
          <div className="grc-stat">
            <small>Regulated Sector Assets</small>
            <b className="c-azure">KSh 1.21T</b>
            <span>SASRA Regulated DT-SACCOs</span>
          </div>
          <div className="grc-stat">
            <small>Total Member Deposits</small>
            <b className="c-blue">KSh 832.7B</b>
            <span>FOSA &amp; Digital Accounts</span>
          </div>
          <div className="grc-stat">
            <small>KUSSCO Fraud Loss</small>
            <b className="c-rose">KSh 13.3B</b>
            <span>Systemic Audit Failure</span>
          </div>
          <div className="grc-stat">
            <small>goAML STR Prep Time</small>
            <b className="c-emerald">-97%</b>
            <span>Via Cygnus Automation</span>
          </div>
        </div>
      </section>

      <section className="grc-section" id="grc-kussco">
        <div className="grc-container">
          <Reveal>
            <div className="grc-heading rose">
              <h2>Systemic Failure &amp; Systemic Lessons: The KUSSCO Crisis</h2>
              <p>
                The loss of KSh 13.3 Billion at the Kenya Union of Savings and Credit Co-operatives
                highlights how manual governance, forged signatures, and legacy spreadsheet controls
                fail in modern cooperative finance.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-rose">
                  <span aria-hidden="true">⚠️</span> Contagion Impact on Institutional SACCO
                  Liquidity
                </h3>
                <p>
                  When KUSSCO collapsed with KSh 17.7B in liabilities against KSh 5.2B in real
                  assets, affiliate SACCOs holding liquidity deposits were forced to absorb severe
                  capital write-offs, reducing dividend yields nationwide.
                </p>
                <div className="chart-box">
                  <ChartCanvas config={kusscoChart} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-azure">
                  <span aria-hidden="true">🔍</span> Breakdown of KUSSCO Operational Failures
                </h3>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Audit Signature Forgery</strong>
                    <b className="c-rose">KSh 3.7B Masked</b>
                  </div>
                  <p>
                    Executive leadership utilized forged signatures of deceased external auditors
                    over multiple years to validate false financial returns.
                  </p>
                </div>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Profit Overstatement</strong>
                    <b className="c-amber">KSh 798M Overstated</b>
                  </div>
                  <p>
                    Falsified accounting entries created artificial net income to justify improper
                    executive bonus payouts and dividend distributions.
                  </p>
                </div>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Irregular Siphoning</strong>
                    <b className="c-rose">KSh 2.7B Commissions</b>
                  </div>
                  <p>
                    Unapproved internal loan disbursements and fraudulent transaction fees siphoned
                    liquidity directly out of the Central Finance Fund.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grc-section" id="grc-regulatory">
        <div className="grc-container">
          <Reveal>
            <div className="grc-heading">
              <h2>The Regulatory Net: SASRA, FRC &amp; Consumer Protection</h2>
              <p>
                Regulators have introduced strict technological mandates targeting paybill float
                risk, data privacy violations, and automated goAML XML compliance.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-3">
            {regulatory.map((r) => (
              <Reveal key={r.title} delay={100}>
                <div className="grc-card">
                  <h3 className={r.color}>
                    <span aria-hidden="true">{r.icon}</span> {r.title}
                  </h3>
                  <ul className="grc-list">
                    {r.items.map(([lead, text]) => (
                      <li key={lead}>
                        <span>
                          <strong>{lead}</strong> {text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="grc-card grc-pipeline-card">
              <h3>
                <span aria-hidden="true">⚙️</span> FRC goAML Automated Validation Pipeline
                Architecture
              </h3>
              <div className="grc-grid-5">
                {pipeline.map(([title, text], i) => (
                  <div className="grc-step" key={title}>
                    <b className={i === pipeline.length - 1 ? "c-emerald" : "c-azure"}>{title}</b>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grc-section" id="grc-revenue">
        <div className="grc-container">
          <Reveal>
            <div className="grc-heading blue">
              <h2>Channel Partner Revenue &amp; SaaS Commercial Framework</h2>
              <p>
                Crowe Mak Technology engages Channel Partners (such as Cyberpro Global) to deliver
                Cygnus GRC software under a tiered revenue-share and markup model.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-blue">
                  <span aria-hidden="true">📈</span> Base License Fees &amp; Partner Commission
                  Split
                </h3>
                <p>
                  Annual license revenues and recurring annual renewals yield up to 30% revenue
                  share for Channel Partners, alongside implementation cuts (10-20%).
                </p>
                <div className="chart-box">
                  <ChartCanvas config={partnerChart} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-azure">
                  <span aria-hidden="true">🧮</span> Interactive SACCO Deal Revenue Calculator
                </h3>
                <GrcCalculator />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grc-section" id="grc-taifa">
        <div className="grc-container">
          <Reveal>
            <div className="grc-heading emerald">
              <h2>Target Use Case Implementation: Taifa SACCO</h2>
              <p>
                Taifa SACCO (KSh 5.78B Assets, 150K Members) serves as an ideal deployment target to
                resolve document fragmentation, biometric verification, and automated GRC
                surveillance.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-rose">
                  <span aria-hidden="true">❌</span> Operational &amp; KYC Bottlenecks
                </h3>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Manual Paper-Based KYC Verification</strong>
                  </div>
                  <p>
                    Physical National IDs, group minutes, and welfare records are checked manually
                    against legacy databases, leading to slow onboarding times.
                  </p>
                </div>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Disjointed Multi-Channel Ingestion</strong>
                  </div>
                  <p>
                    Data captured across 18 branches and mobile FOSA channels lacks central
                    relational integrity, risking goAML XML validation failure.
                  </p>
                </div>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Vulnerability to Insider Overrides</strong>
                  </div>
                  <p>
                    Lack of real-time audit trails allows unauthorized overrides of loan schedules
                    or suppressed compliance alerts.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-emerald">
                  <span aria-hidden="true">✅</span> The Cygnus Management Dashboard Solution
                </h3>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>OCR/ICR Intelligent Document Ingestion</strong>
                  </div>
                  <p>
                    Scanned IDs and minutes in EDMS are automatically converted to digital text and
                    mapped directly to member CBS profiles.
                  </p>
                </div>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Continuous Watchlist &amp; Sanctions Screening</strong>
                  </div>
                  <p>
                    Automated screening of all 150,000+ member profiles against UN, OFAC, and
                    domestic PEP watchlists in real time.
                  </p>
                </div>
                <div className="grc-mini">
                  <div className="grc-mini-head">
                    <strong>Immutable Cryptographic Audit Logging</strong>
                  </div>
                  <p>
                    Every staff interaction, loan adjustment, or AML flag resolution is recorded in
                    an unalterable GRC audit ledger.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grc-section" id="grc-compare">
        <div className="grc-container">
          <Reveal>
            <div className="grc-heading amber">
              <h2>Technological Contrast: Cygnus Continuous GRC vs Static IPRS</h2>
              <p>
                Why relying solely on government identity check gateways (IPRS) leaves SACCOs
                exposed to regulatory breaches, and how Cygnus resolves time consumption.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-amber">
                  <span aria-hidden="true">🕸️</span> Capabilities Matrix Radar Comparison
                </h3>
                <p>
                  IPRS confirms citizen existence at a single moment. Cygnus provides continuous
                  surveillance, transaction monitoring, and automated XML reporting.
                </p>
                <div className="chart-box">
                  <ChartCanvas config={radarChart} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-azure">
                  <span aria-hidden="true">⏱️</span> Solving the Time Consumption Bottleneck in FRC
                  Reporting
                </h3>
                <p>
                  Filing a Suspicious Transaction Report (STR) manually using IPRS requires
                  extracting paper files, copying core banking logs, manually retyping XML nodes,
                  and fixing formatting errors under a strict 2-day statutory deadline.
                </p>
                <div className="chart-box">
                  <ChartCanvas config={timeChart} />
                </div>
                <div className="grc-takeaway">
                  <b>Key Takeaway for SACCO Boards:</b>
                  <p>
                    IPRS is an identity lookup tool, not a compliance engine. Cygnus sits on top of
                    IPRS and CBS data streams to eliminate human error, automate goAML XML
                    generation, and guarantee compliance with SASRA and FRC directives.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Cta />

      <div className="grc-foot">
        <p>
          Kenyan SACCO Strategic GRC Infrastructure Framework • Crowe Mak Technology LLC &amp;
          Channel Partners
        </p>
        <p>Designed for DT-SACCOs, SASRA Compliance Officers, MLROs &amp; Technical Integrators</p>
      </div>
    </main>
  );
}

/* ---------- standard interior page ---------- */

function StandardPage({ data, path }: { data: (typeof pageData)[string]; path: string }) {
  const academy = path === "/academy";
  return (
    <main>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow light">{data.eyebrow}</span>
          <h1>{data.title}</h1>
        </Reveal>
        <Reveal delay={120}>
          <p>{data.intro}</p>
        </Reveal>
        <Reveal delay={200}>
          <div className="actions">
            <Link href="/contact" className="button primary">
              Talk to our experts <Arrow />
            </Link>
            {academy && (
              <a href="https://cyberproglobal.com/programs" className="text-link light">
                View programmes <Arrow />
              </a>
            )}
          </div>
        </Reveal>
      </section>
      <section className="page-overview section">
        <Reveal>
          <span className="eyebrow">Our approach</span>
          <h2>
            From complexity to <em>confident progress.</em>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="lead">
            {data.intro} Our work is practical, collaborative and shaped around the outcomes your
            organization needs.
          </p>
        </Reveal>
      </section>
      <section className="page-capabilities section">
        <Reveal>
          <span className="eyebrow">Core capabilities</span>
        </Reveal>
        <Reveal className="capabilities-grid" delay={120}>
          {data.items.map((item, i) => (
            <article key={item}>
              <span>0{i + 1}</span>
              <h3>{item}</h3>
              <p>
                Focused expertise, clear guidance and implementation support built around your
                operating environment.
              </p>
            </article>
          ))}
        </Reveal>
      </section>
      {academy && (
        <section className="academy-link section dark-section">
          <Reveal>
            <span className="eyebrow light">Existing learner?</span>
            <h2>Your learning continues on the Cyberpro platform.</h2>
          </Reveal>
          <Reveal delay={120}>
            <a href="https://cyberpro.global" className="button white">
              Open learning portal <Arrow />
            </a>
          </Reveal>
        </section>
      )}
      <Cta />
    </main>
  );
}

/* ---------- app ---------- */

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => {
      setPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  const data = pageData[path];
  useEffect(() => {
    const base = "Cyberpro Global — Technology. Security. Resilience.";
    document.title =
      path === "/sacco-grc"
        ? "SACCO GRC Intelligence · Cyberpro Global"
        : data
          ? `${data.title} · Cyberpro Global`
          : base;
  }, [data, path]);
  return (
    <>
      <Header />
      {path === "/" ? (
        <Home />
      ) : path === "/sacco-grc" ? (
        <SaccoGrcPage />
      ) : path === "/contact" ? (
        <Contact />
      ) : data ? (
        <StandardPage data={data} path={path} />
      ) : (
        <main>
          <section className="page-hero not-found">
            <Reveal>
              <span className="eyebrow light">404</span>
              <h1>That page has moved.</h1>
            </Reveal>
            <Reveal delay={120}>
              <p>Explore Cyberpro Global&rsquo;s corporate capabilities and insights.</p>
            </Reveal>
            <Reveal delay={200}>
              <div className="actions">
                <Link href="/" className="button primary">
                  Return home <Arrow />
                </Link>
              </div>
            </Reveal>
          </section>
        </main>
      )}
      <Footer />
    </>
  );
}
