import { FormEvent, forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import Chart from "chart.js/auto";
import type { ChartConfiguration } from "chart.js";
import { createGlobe } from "./lib/cobe";

// one type family across the whole site — charts included
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

type Menu = { label: string; href: string; desc?: string };

const menus: Record<string, Menu[]> = {
  Solutions: [
    {
      label: "Cybersecurity",
      href: "/cybersecurity",
      desc: "Proactive protection, real-time threat detection and incident management.",
    },
    {
      label: "Network Security",
      href: "/network-security",
      desc: "Layered protection for the infrastructure your business runs on.",
    },
    {
      label: "Cloud Security",
      href: "/cloud-security",
      desc: "Control across public, private and hybrid cloud environments.",
    },
    {
      label: "Compliance as a Service",
      href: "/compliance-as-a-service",
      desc: "Continuous compliance, monitoring and reporting as a managed service.",
    },
    {
      label: "Red Teaming",
      href: "/red-teaming",
      desc: "Real-world attack simulation against your defenses.",
    },
    {
      label: "Awareness Training",
      href: "/cybersecurity-awareness-training",
      desc: "Build a workforce that recognizes and reports threats.",
    },
  ],
  Services: [
    { label: "Network Security", href: "/network-security" },
    { label: "Cloud Security", href: "/cloud-security" },
    { label: "Information Security Management", href: "/information-security-management" },
    { label: "Compliance as a Service", href: "/compliance-as-a-service" },
    { label: "Compliance Audit & Consulting", href: "/compliance-audit-consulting" },
    { label: "Red Teaming", href: "/red-teaming" },
    { label: "Penetration Testing", href: "/penetration-testing" },
    { label: "Incident Handling", href: "/incident-handling" },
    { label: "Cyber Investigation", href: "/cyber-investigation" },
    { label: "Ransomware Protection", href: "/ransomware-protection" },
    { label: "Vulnerability Management", href: "/vulnerability-management" },
    { label: "Anti-Piracy", href: "/anti-piracy" },
    { label: "Awareness Training", href: "/cybersecurity-awareness-training" },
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
    title: "Network Security",
    text: "Layered protection for your network infrastructure — multi-factor authentication, isolation of critical systems, vulnerability scanning and continuous monitoring.",
    href: "/network-security",
  },
  {
    n: "02",
    icon: "cloud",
    title: "Cloud Security",
    text: "Take control of public, private and hybrid cloud — detecting and remediating misconfigurations with continuous compliance assessment.",
    href: "/cloud-security",
  },
  {
    n: "03",
    icon: "layers",
    title: "Information Security Management",
    text: "Build and mature an information security management system aligned to your business priorities, risk and recognized good practice.",
    href: "/information-security-management",
  },
  {
    n: "04",
    icon: "cpu",
    title: "Compliance as a Service",
    text: "Managed compliance — breach incident management, monitoring, reporting and recurring testing to keep you continuously secure.",
    href: "/compliance-as-a-service",
  },
  {
    n: "05",
    icon: "flask",
    title: "Red Teaming & Penetration Testing",
    text: "Real-world attack simulation — reconnaissance, exploitation and defense testing with actionable, prioritized reporting.",
    href: "/red-teaming",
  },
  {
    n: "06",
    icon: "cap",
    title: "Cybersecurity Awareness Training",
    text: "Turn your people into your first line of defense with practical, role-based security awareness training.",
    href: "/cybersecurity-awareness-training",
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
  "Network Security",
  "Cloud Security",
  "Red Teaming",
  "Penetration Testing",
  "Incident Handling",
  "Cyber Investigation",
  "Compliance as a Service",
  "Ransomware Protection",
  "Vulnerability Management",
  "Awareness Training",
];

const pageData: Record<
  string,
  {
    eyebrow: string;
    title: string;
    intro: string;
    approachTitle: string;
    approach: string;
    items: { title: string; text: string }[];
  }
> = {
  "/company": {
    eyebrow: "About Cyberpro Global",
    title: "Technology. Security. Resilience.",
    intro:
      "Technology is developing at an exponential rate, yet practical education remains isolated. Cyberpro Global bridges this divide — an integrated cybersecurity, technology, research and professional development organization with African roots and global ambitions.",
    approachTitle: "One organization, four *practices.*",
    approach:
      "Advisory, engineering, research and education — each practice strengthening the other three, from our home in Nairobi to the organizations we serve worldwide.",
    items: [
      {
        title: "Security-first thinking",
        text: "Security designed in from the start, not bolted on after.",
      },
      {
        title: "Engineering excellence",
        text: "Systems built to recognized standards by practitioners who operate them.",
      },
      {
        title: "Research-led innovation",
        text: "Applied research that keeps practice ahead of the threat.",
      },
      {
        title: "Long-term partnership",
        text: "Relationships measured in years, measured by capability that lasts.",
      },
    ],
  },
  "/cybersecurity": {
    eyebrow: "Cybersecurity",
    title: "Proactive protection. Real-time detection. Effective response.",
    intro:
      "We safeguard your systems, applications and data from cyber-attacks — with proactive protection, real-time threat detection and effective incident management across people, process and technology.",
    approachTitle: "Protection, detection, *response.*",
    approach:
      "Every engagement starts with your business risk, not a generic checklist. We map threats to the systems and data that matter most to you, layer controls across people, process and technology, then validate the result — so protection, detection and response improve measurably, not just on paper.",
    items: [
      {
        title: "System protection",
        text: "Hardened configurations for endpoints, servers and applications — built around recognized baselines and continuously verified.",
      },
      {
        title: "Threat detection",
        text: "Monitoring across your estate with clear escalation paths, so real alerts reach the right people while there is still time to act.",
      },
      {
        title: "Incident management",
        text: "Tested response playbooks that define who does what and when — covering containment, communication and recovery.",
      },
      {
        title: "Skills & awareness",
        text: "Practical enablement so your teams recognize security events early and escalate them correctly.",
      },
    ],
  },
  "/network-security": {
    eyebrow: "Network Security",
    title: "Protect the infrastructure your business runs on.",
    intro:
      "We defend your network against threats — ensuring the confidentiality, integrity and availability of your systems and data with layered controls, continuous monitoring and rapid response.",
    approachTitle: "The network, *defended.*",
    approach:
      "Every service you run depends on the network beneath it, so we defend it in layers — controlling access at the perimeter, segmenting what matters, watching traffic continuously and rehearsing the response before an incident forces it.",
    items: [
      {
        title: "Firewall & perimeter hardening",
        text: "Rule reviews, cleanup and standards-based configurations that shrink your attack surface without breaking legitimate traffic.",
      },
      {
        title: "Multi-factor authentication",
        text: "Phased MFA rollouts across remote access, privileged accounts and business applications.",
      },
      {
        title: "Network vulnerability scanning",
        text: "Scheduled scans that surface weak points in servers, devices and configurations — ranked by the risk they carry.",
      },
      {
        title: "24/7 traffic monitoring",
        text: "Continuous visibility across your estate, with anomalies triaged by analysts rather than left as unread alerts.",
      },
    ],
  },
  "/cloud-security": {
    eyebrow: "Cloud Security",
    title: "Take control of every cloud environment.",
    intro:
      "Public, private or hybrid — we help you gain control of your cloud estate by detecting and remediating security misconfigurations and vulnerabilities before they become breaches.",
    approachTitle: "The cloud, *under control.*",
    approach:
      "Most cloud risk is configuration risk. We work estate-wide — public, private or hybrid — finding the misconfigurations and exposures attackers look for first, then putting the guardrails and monitoring in place that keep them from coming back.",
    items: [
      {
        title: "Misconfiguration detection",
        text: "Systematic review of storage, identities, networks and workloads against hardening baselines.",
      },
      {
        title: "Continuous compliance assessment",
        text: "Automated checks that keep your estate aligned to recognized standards as it changes.",
      },
      {
        title: "Real-time threat detection",
        text: "Visibility across cloud workloads with alerts routed to a defined response path.",
      },
      {
        title: "Custom response plans",
        text: "Playbooks tuned to your estate, so containment and recovery follow rehearsed steps.",
      },
    ],
  },
  "/information-security-management": {
    eyebrow: "Information Security Management",
    title: "A stronger operating model for security.",
    intro:
      "Build and mature an information security management system aligned to business priorities, risk and recognized good practice — from strategy to controls to culture.",
    approachTitle: "Security as an *operating model.*",
    approach:
      "Security that lasts is an operating model, not a binder. We build your ISMS around the business — its risk appetite, its priorities, its people — aligning strategy, controls and governance so security becomes routine, not friction.",
    items: [
      {
        title: "Security strategy",
        text: "A pragmatic roadmap tied to business objectives, risk and budget — sequenced so early wins fund the long game.",
      },
      {
        title: "ISMS advisory",
        text: "Design and maturation of an information security management system aligned to recognized good practice.",
      },
      {
        title: "Control frameworks",
        text: "Control sets selected and implemented proportionate to your actual risk.",
      },
      {
        title: "Security governance",
        text: "Policies, roles and reporting lines that give leadership visibility and accountability.",
      },
    ],
  },
  "/compliance-as-a-service": {
    eyebrow: "Compliance as a Service",
    title: "Continuous compliance, without the overhead.",
    intro:
      "Data breach incident management, monitoring, reporting and recurring testing — a managed service that keeps your organization continuously compliant and secure.",
    approachTitle: "Compliance, *continuously.*",
    approach:
      "Regulatory pressure does not pause, so neither do we. As a managed service we monitor, test and report continuously — turning obligations from a recurring scramble into a steady, evidenced rhythm.",
    items: [
      {
        title: "Breach incident management",
        text: "Prepared response for data-breach scenarios — detection support, containment and regulator-ready documentation.",
      },
      {
        title: "Continuous monitoring",
        text: "Ongoing oversight of controls and exposures across your environment.",
      },
      {
        title: "Regulatory reporting",
        text: "Clear, timely reporting that demonstrates control to regulators and stakeholders.",
      },
      {
        title: "Recurring security testing",
        text: "Scheduled testing that verifies controls still work as your systems change.",
      },
    ],
  },
  "/compliance-audit-consulting": {
    eyebrow: "Compliance Audit & Consulting",
    title: "Know exactly where you stand.",
    intro:
      "We identify and address security vulnerabilities, prioritize risk and test your defenses against realistic attack scenarios — mapped to ISO 27001 and NIST.",
    approachTitle: "Clarity before *action.*",
    approach:
      "You cannot close a gap you have not measured. We assess where you stand against recognized standards, prioritize by real risk, and give leadership a defensible, sequenced plan — not a three-hundred-row spreadsheet.",
    items: [
      {
        title: "Gap assessments",
        text: "Structured review of controls against ISO 27001, NIST and applicable regulatory expectations.",
      },
      {
        title: "Risk prioritization",
        text: "Findings ranked by exploitation likelihood and business impact, so effort lands where it counts.",
      },
      {
        title: "ISO 27001 & NIST alignment",
        text: "Practical mapping and remediation guidance toward recognized frameworks.",
      },
      {
        title: "Board-level reporting",
        text: "Concise briefings that let leadership make decisions with confidence.",
      },
    ],
  },
  "/red-teaming": {
    eyebrow: "Red Teaming",
    title: "See your defenses the way an attacker does.",
    intro:
      "Our red teams simulate real-world cyberattacks to evaluate your security posture, identify vulnerabilities and strengthen defenses — from reconnaissance to exploitation, defense testing and full reporting.",
    approachTitle: "Think like the *attacker.*",
    approach:
      "A red team engagement answers one question: does your defense work against a real adversary? Our operators simulate realistic attacks — from open-source reconnaissance to attempted exploitation — then hand you the story of your defense, not just a vulnerability list.",
    items: [
      {
        title: "Reconnaissance",
        text: "Open-source and infrastructure enumeration, exactly as an attacker would begin.",
      },
      {
        title: "Exploitation",
        text: "Controlled attempts to breach defenses using the paths real attackers use.",
      },
      {
        title: "Defense testing",
        text: "Measurement of what your people and tools actually detect and stop during the exercise.",
      },
      {
        title: "Actionable reporting",
        text: "A clear narrative of what worked, what failed and what to fix first.",
      },
    ],
  },
  "/penetration-testing": {
    eyebrow: "Penetration Testing",
    title: "Find weaknesses before attackers do.",
    intro:
      "We assess your security posture, identify exploitable vulnerabilities and verify alignment with industry standards such as ISO 27001 and NIST.",
    approachTitle: "Tested like a real *attack.*",
    approach:
      "We test the way attackers attack — with defined scope, real techniques and evidence at every step. Each engagement ends with prioritized, reproducible findings your engineers can act on, verified against ISO 27001 and NIST expectations.",
    items: [
      {
        title: "Infrastructure testing",
        text: "Networks, servers and devices examined for exploitable weaknesses.",
      },
      {
        title: "Application testing",
        text: "Web and mobile applications reviewed for injection, authentication and logic flaws.",
      },
      {
        title: "Standards alignment",
        text: "Findings mapped to recognized standards so remediation fits your compliance posture.",
      },
      {
        title: "Remediation guidance",
        text: "Prioritized, practical fixes — with re-testing to confirm they hold.",
      },
    ],
  },
  "/incident-handling": {
    eyebrow: "Incident Handling",
    title: "When it happens, we move.",
    intro:
      "Our analysts investigate, isolate infected machines and respond to attacks in progress — with 24/7 coverage and active threat hunting.",
    approachTitle: "Prepared to *respond.*",
    approach:
      "In an incident, minutes matter. Our analysts respond around the clock — investigating, containing and hunting — with a single focus: limit damage, preserve evidence and restore normal operations fast.",
    items: [
      {
        title: "24/7 response",
        text: "Analysts on call at any hour, with defined severity levels and escalation paths.",
      },
      {
        title: "Containment & isolation",
        text: "Rapid isolation of affected machines and accounts to stop lateral movement.",
      },
      {
        title: "Active threat hunting",
        text: "Proactive searches for signs the attacker left behind — or has not used yet.",
      },
      {
        title: "Recovery support",
        text: "Guided restoration with lessons captured before the incident closes.",
      },
    ],
  },
  "/cyber-investigation": {
    eyebrow: "Cyber Investigation",
    title: "Get to the truth of every incident.",
    intro:
      "We investigate cyber incidents end to end — collecting and preserving digital evidence to establish what happened, who was involved and how to prevent recurrence.",
    approachTitle: "Facts, not *guesswork.*",
    approach:
      "When something happens, you need truth, not speculation. We investigate methodically — preserving evidence first, establishing facts second — so the response, the report and any subsequent action stand on defensible ground.",
    items: [
      {
        title: "Digital forensics",
        text: "Careful examination of systems, logs and artifacts to establish what occurred.",
      },
      {
        title: "Evidence preservation",
        text: "Chain-of-custody discipline that keeps findings usable in formal or legal settings.",
      },
      {
        title: "Root-cause analysis",
        text: "The how and why behind the incident — not just the symptoms.",
      },
      {
        title: "Expert reporting",
        text: "Clear, structured findings that leadership and authorities can act on.",
      },
    ],
  },
  "/ransomware-protection": {
    eyebrow: "Ransomware Protection",
    title: "Resilience against extortion attacks.",
    intro:
      "We prepare your organization for ransomware — hardening entry points and planning for fast containment and recovery, so an attack never becomes a catastrophe.",
    approachTitle: "Ready for the *worst.*",
    approach:
      "Ransomware is a business-integrity problem before it is a technical one. We harden the entry points extortionists rely on and rehearse recovery until it is muscle memory — so an attack becomes an incident, not a catastrophe.",
    items: [
      {
        title: "Entry-point hardening",
        text: "Closing the access paths — exposed services, weak authentication, unpatched edges — attackers use first.",
      },
      {
        title: "Backup & recovery strategy",
        text: "Backups that are isolated, tested and actually restorable when it counts.",
      },
      {
        title: "Fast containment",
        text: "Pre-planned isolation and response steps that limit encryption spread.",
      },
      {
        title: "Tabletop exercises",
        text: "Rehearsed scenarios that surface gaps before real attackers do.",
      },
    ],
  },
  "/vulnerability-management": {
    eyebrow: "Vulnerability Management",
    title: "A continuous answer to emerging risk.",
    intro:
      "Recurring scans, prioritized remediation and verification — vulnerability management as an ongoing discipline, not a one-off project.",
    approachTitle: "Exposure, *shrinking.*",
    approach:
      "New vulnerabilities surface daily; managing them is a discipline, not a project. We run the cycle end to end — scan, prioritize, track, verify — so your exposure shrinks over time instead of resetting each quarter.",
    items: [
      {
        title: "Recurring vulnerability scans",
        text: "Scheduled, authenticated scans across infrastructure and applications.",
      },
      {
        title: "Risk-based prioritization",
        text: "Findings ranked by exploitability and business context, not raw severity scores.",
      },
      {
        title: "Remediation tracking",
        text: "Ownership and deadlines tracked to closure, with clear reporting on progress.",
      },
      {
        title: "Re-test verification",
        text: "Fixed findings re-tested to confirm the fix actually holds.",
      },
    ],
  },
  "/anti-piracy": {
    eyebrow: "Anti-Piracy",
    title: "Protect your intellectual property.",
    intro:
      "We help organizations and rights-holders combat software piracy and unauthorized use — detection, enforcement support and protective controls.",
    approachTitle: "Your IP, *protected.*",
    approach:
      "Piracy drains revenue and puts uncontrolled software inside your ecosystem. We combine detection with practical enforcement and preventive controls — protecting revenue while reducing the risk counterfeit deployments carry.",
    items: [
      {
        title: "Piracy detection",
        text: "Systematic discovery of unauthorized use and distribution of your software.",
      },
      {
        title: "Enforcement support",
        text: "Evidence and documentation that supports takedown and legal action.",
      },
      {
        title: "Licensing controls",
        text: "Hardening of licensing and activation so legitimate use stays verifiable.",
      },
      {
        title: "Ongoing monitoring",
        text: "Continuous watch so new infringements surface quickly.",
      },
    ],
  },
  "/cybersecurity-awareness-training": {
    eyebrow: "Cybersecurity Awareness Training",
    title: "Turn your people into your first line of defense.",
    intro:
      "Practical training that teaches staff to recognize security incidents and manage them appropriately — reducing the human risk behind most breaches.",
    approachTitle: "People, *trained to defend.*",
    approach:
      "Most breaches start with a person, not a firewall. We train the behaviors that change that — measured, repeated and role-relevant — so your staff recognize threats early and escalate them, turning your biggest risk surface into a detection layer.",
    items: [
      {
        title: "Phishing simulation",
        text: "Realistic campaigns that measure who clicks, who reports and how quickly.",
      },
      {
        title: "Security awareness programme",
        text: "Structured, ongoing content that keeps security present — not an annual slide deck.",
      },
      {
        title: "Incident recognition",
        text: "Clear, simple guidance on what to report and how.",
      },
      {
        title: "Role-based training",
        text: "Deeper content for finance, IT and leadership — the people attackers target hardest.",
      },
    ],
  },
  "/research": {
    eyebrow: "Research & Innovation",
    title: "Researching tomorrow. Building today.",
    intro:
      "Interdisciplinary teams working on problems that matter to Africa and the world — applied research in cybersecurity, AI safety and critical infrastructure protection, published across journals and conferences.",
    approachTitle: "Problems that *matter.*",
    approach:
      "Our research agenda is set by the problems our clients and continent actually face — then tested in our own labs before it reaches a classroom or an engagement. Findings are published, peer-reviewed and folded back into practice.",
    items: [
      {
        title: "Applied Cyber Defense",
        text: "Detection engineering, adversary simulation and defense validation grounded in real conditions.",
      },
      {
        title: "AI Security & Trust",
        text: "Adversarial robustness, model risk and trustworthiness of deployed machine learning systems.",
      },
      {
        title: "Critical Infrastructure Resilience",
        text: "Protection approaches for the systems economies depend on.",
      },
      {
        title: "Peer-reviewed publications",
        text: "Research shared through journals and conferences — open to scrutiny, open to all.",
      },
    ],
  },
  "/industries": {
    eyebrow: "Industries",
    title: "Expertise shaped around your operating reality.",
    intro:
      "Different sectors face different risks. We connect sector understanding with cybersecurity, engineering and resilience expertise.",
    approachTitle: "Context changes *everything.*",
    approach:
      "Sector context changes what secure means. We pair practitioners who know your regulator, your systems and your constraints with the engineering and research bench behind them — so advice fits your operating reality.",
    items: [
      {
        title: "Government",
        text: "Protect public services, sensitive information and critical national infrastructure.",
      },
      {
        title: "Financial services",
        text: "Strengthen digital trust, manage regulatory risk and build operational resilience.",
      },
      {
        title: "Education",
        text: "Secure learning environments while enabling accessible digital education.",
      },
      {
        title: "Healthcare",
        text: "Protect sensitive health data and the systems that support quality care.",
      },
      {
        title: "Telecommunications",
        text: "Secure connected infrastructure and the services communities depend on.",
      },
      {
        title: "Enterprise & SMEs",
        text: "Scale securely with practical technology and risk strategies built for growth.",
      },
    ],
  },
  "/academy": {
    eyebrow: "Cyberpro Global Academy",
    title: "Where defenders are built.",
    intro:
      "The Academy trains professionals in live-fire labs, certification-aligned programmes and real-world career support — from first login to first day on the job. New cohorts begin every month across full-time, part-time and self-paced formats.",
    approachTitle: "Practice beats *theory.*",
    approach:
      "Defenders are built, not born. The Academy teaches in live-fire labs where practice beats theory — certification-aligned, cohort-based and mentored by practitioners who do the work they teach — from first login to first day on the job.",
    items: [
      {
        title: "Live-fire virtual labs",
        text: "Sandboxed, real-world topologies where students break and fix real systems.",
      },
      {
        title: "Certification-aligned programmes",
        text: "Curricula mapped to recognized certification paths across security, cloud, AI and governance.",
      },
      {
        title: "Monthly cohort intakes",
        text: "Full-time, part-time and self-paced formats starting every month.",
      },
      {
        title: "Career support & mentorship",
        text: "Weekly mentorship from active practitioners and career support into first roles.",
      },
    ],
  },
  "/insights": {
    eyebrow: "Insights & Publications",
    title: "Ideas for a more secure digital future.",
    intro:
      "Security research, technical guides, student stories, and career advice from across Cyberpro Global.",
    approachTitle: "What we *learn.*",
    approach:
      "Insight is how research earns its keep. Here we share what we learn — technical guides from practitioners, research briefs from our labs, and stories from the professionals this work builds.",
    items: [
      {
        title: "Cybersecurity research",
        text: "Findings and briefs from our applied research groups.",
      },
      {
        title: "Technical guides",
        text: "Practitioner-written guidance you can put to work.",
      },
      {
        title: "Student stories",
        text: "How learners moved from first lab to first role.",
      },
      {
        title: "Career advice",
        text: "Practical paths into and across the security profession.",
      },
    ],
  },
  "/partnerships": {
    eyebrow: "Partnerships",
    title: "Stronger together. Securing digital progress.",
    intro:
      "Run student cohorts, embed certification-aligned curriculum, develop faculty, and give your institution reserved access to virtual cyber labs — a structured, four-stage partnership piloted before it scales.",
    approachTitle: "Capability that *scales.*",
    approach:
      "Partnership is how capability scales. With universities, governments and enterprises we run a structured four-stage model — pilot first, then scale — covering cohorts, curriculum, faculty and labs, so institutions build capability that outlasts any single programme.",
    items: [
      {
        title: "Student cohorts",
        text: "Structured intakes run in partnership with your institution.",
      },
      {
        title: "Curriculum integration",
        text: "Certification-aligned content embedded into your programmes.",
      },
      {
        title: "Faculty development",
        text: "Training and support so your staff teach from practice, not slides.",
      },
      {
        title: "Reserved lab access",
        text: "Priority access to live-fire virtual labs for your learners.",
      },
    ],
  },
  "/careers": {
    eyebrow: "Careers",
    title: "Do work that strengthens digital futures.",
    intro:
      "Join a community of learners, partners, and researchers building Africa's digital resilience together — community, curiosity, and craft.",
    approachTitle: "Craft that *compounds.*",
    approach:
      "We hire for curiosity and craft, then invest heavily in both. Working here means teaching what you know, researching what is next and defending what matters — alongside a community that treats learning as the job.",
    items: [
      {
        title: "Cybersecurity",
        text: "Advisory, testing and detection engineering roles across client work.",
      },
      {
        title: "Engineering",
        text: "Software, cloud and platform engineering with security as a first requirement.",
      },
      {
        title: "Research",
        text: "Applied research across cyber defense, AI safety and infrastructure resilience.",
      },
      {
        title: "Professional education",
        text: "Instructors and mentors shaping Africa's next defenders.",
      },
    ],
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
  warn: (
    <>
      <path d="M12 3.5 21.5 20h-19L12 3.5z" strokeLinejoin="round" />
      <path d="M12 9.5v4.5" strokeLinecap="round" />
      <path d="M12 17v.01" strokeLinecap="round" />
    </>
  ),
  bank: (
    <>
      <path d="M3 9.5 12 3l9 6.5" strokeLinejoin="round" />
      <path d="M4 21V10.5M20 21V10.5M8.5 21v-7.5M15.5 21v-7.5M2.5 21h19" strokeLinecap="round" />
    </>
  ),
  file: (
    <>
      <path d="M6 2.5h8.5L20 8v13.5H6z" strokeLinejoin="round" />
      <path d="M14.5 2.5V8H20M9 13h8M9 17h5" strokeLinecap="round" />
    </>
  ),
  x: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6M15 9l-6 6" strokeLinecap="round" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.4 2.4 4.8-5.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2.5" strokeLinecap="round" />
    </>
  ),
  trending: (
    <>
      <path d="m3 17 6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  calc: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <path
        d="M9 6.5h6M9 11h.01M12 11h.01M15 11h.01M9 14.5h.01M12 14.5h.01M15 14.5h.01M9 18h6"
        strokeLinecap="round"
      />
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
      <span className="radar-ticks"></span>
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

/* ---------- hero-nova (ported from cyberproglobal.com) ---------- */

function HeroArrow({ size = 17 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function HeroBuilding({ size = 17 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 12h4" />
      <path d="M10 8h4" />
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
      <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    </svg>
  );
}

function HeroServer({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  );
}

function HeroShield({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function HeroFlask({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
    </svg>
  );
}

type RangeEvent =
  | { type: "drill-detected"; id: string; label: string }
  | { type: "drill-engaged"; id: string; label: string }
  | { type: "drill-neutralized"; id: string; label: string; total: number };

type GlobeMarker = {
  location: [number, number];
  size: number;
  color: [number, number, number];
  id: string;
};
type GlobeArc = {
  from: [number, number];
  to: [number, number];
  id: string;
  color: [number, number, number];
};

const HQ_LOCATION: [number, number] = [-1.2921, 36.8219];

const GLOBE_CITIES = [
  { id: "london", label: "London", location: [51.5074, -0.1278] as [number, number] },
  { id: "frankfurt", label: "Frankfurt", location: [50.1109, 8.6821] as [number, number] },
  { id: "dubai", label: "Dubai", location: [25.2048, 55.2708] as [number, number] },
  { id: "mumbai", label: "Mumbai", location: [19.076, 72.8777] as [number, number] },
  { id: "singapore", label: "Singapore", location: [1.3521, 103.8198] as [number, number] },
  { id: "tokyo", label: "Tokyo", location: [35.6762, 139.6503] as [number, number] },
  { id: "sydney", label: "Sydney", location: [-33.8688, 151.2093] as [number, number] },
  { id: "joburg", label: "Johannesburg", location: [-26.2041, 28.0473] as [number, number] },
  { id: "saopaulo", label: "São Paulo", location: [-23.5505, -46.6333] as [number, number] },
  { id: "newyork", label: "New York", location: [40.7128, -74.006] as [number, number] },
  {
    id: "sanfrancisco",
    label: "San Francisco",
    location: [37.7749, -122.4194] as [number, number],
  },
];

const THREAT_ORIGINS = [
  { id: "northatlantic", label: "N. Atlantic", location: [38.4, -45.2] as [number, number] },
  { id: "maghreb", label: "Off Maghreb", location: [31.8, -6.4] as [number, number] },
  { id: "caspian", label: "Caspian Sea", location: [40.9, 51.3] as [number, number] },
  { id: "bengal", label: "Bay of Bengal", location: [14.4, 87.4] as [number, number] },
  { id: "sahara", label: "Sahara", location: [22.6, 12.9] as [number, number] },
  { id: "malacca", label: "Malacca Strait", location: [4.2, 99.6] as [number, number] },
  { id: "southatlantic", label: "S. Atlantic", location: [-30, -15] as [number, number] },
  { id: "baltic", label: "Baltic Sea", location: [56, 19] as [number, number] },
];

const RANGE_COLORS = {
  marker: [0.45, 0.82, 0.96] as [number, number, number],
  hubHot: [0.82, 0.98, 1] as [number, number, number],
  hq: [1, 0.19, 0.36] as [number, number, number],
  hqAlert: [1, 0.45, 0.52] as [number, number, number],
  threat: [1, 0.25, 0.32] as [number, number, number],
  threatFading: [0.66, 0.5, 0.55] as [number, number, number],
  threatDone: [0.42, 0.5, 0.58] as [number, number, number],
};

function mixColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  const c = Math.min(Math.max(t, 0), 1);
  return [a[0] + (b[0] - a[0]) * c, a[1] + (b[1] - a[1]) * c, a[2] + (b[2] - a[2]) * c];
}

function smooth(t: number) {
  const c = Math.min(Math.max(t, 0), 1);
  return c * c * (3 - 2 * c);
}

function createRangeSim({ reducedMotion = false } = {}) {
  const heat = new Map<string, number>();
  let events: RangeEvent[] = [];
  let nextPing = 1400;
  let pingIndex = 0;
  let drill: {
    id: string;
    origin: (typeof THREAT_ORIGINS)[number];
    phase: string;
    t: number;
  } | null = null;
  let nextDrill = 5200;
  let drillCount = 0;
  let neutralized = 0;
  let version = 0;
  const rand = (min: number, max: number) => min + Math.random() * (max - min);

  function step(dt: number) {
    if (reducedMotion) return;
    const d = Math.min(dt, 64) / 1000;
    if ((nextPing -= dt) <= 0) {
      const city = GLOBE_CITIES[pingIndex % GLOBE_CITIES.length];
      pingIndex += 1;
      heat.set(city.id, Math.max(heat.get(city.id) ?? 0, 1));
      version += 1;
      nextPing = rand(1500, 2800);
    }
    for (const [id, h] of heat) {
      const next = h - 0.5 * d;
      if (next <= 0) {
        heat.delete(id);
        version += 1;
      } else heat.set(id, next);
    }
    if (!drill) {
      if ((nextDrill -= dt) <= 0) {
        drillCount += 1;
        drill = {
          id: `drill-${drillCount}`,
          origin: THREAT_ORIGINS[Math.floor(Math.random() * THREAT_ORIGINS.length)],
          phase: "inbound",
          t: 0,
        };
        nextDrill += rand(9500, 16000);
        version += 1;
        events.push({ type: "drill-detected", id: drill.id, label: drill.origin.label });
      }
    } else {
      drill.t += dt;
      const { phase, t } = drill;
      if (phase === "inbound" && t > 1900) {
        drill.phase = "engaged";
        drill.t = 0;
        version += 1;
        events.push({ type: "drill-engaged", id: drill.id, label: drill.origin.label });
      } else if (phase === "engaged" && t > 1600) {
        drill.phase = "neutralized";
        drill.t = 0;
        neutralized += 1;
        version += 1;
        events.push({
          type: "drill-neutralized",
          id: drill.id,
          label: drill.origin.label,
          total: neutralized,
        });
      } else if (phase === "neutralized" && t > 1500) {
        drill = null;
        version += 1;
      }
    }
  }

  function arcColor(): [number, number, number] | null {
    if (!drill) return null;
    if (drill.phase === "inbound") return RANGE_COLORS.threat;
    if (drill.phase === "engaged")
      return mixColor(RANGE_COLORS.threat, RANGE_COLORS.threatFading, 0.5);
    return mixColor(
      RANGE_COLORS.threatFading,
      RANGE_COLORS.threatDone,
      Math.min(drill.t / 1500, 1),
    );
  }

  function buildArcs(): GlobeArc[] {
    const color = arcColor();
    if (!drill || !color) return [];
    return [{ from: drill.origin.location, to: HQ_LOCATION, id: drill.id, color }];
  }

  function buildMarkers(): GlobeMarker[] {
    const markers: GlobeMarker[] = [
      {
        location: HQ_LOCATION,
        size: 0.062,
        color: drill ? RANGE_COLORS.hqAlert : RANGE_COLORS.hq,
        id: "nairobi",
      },
    ];
    for (const city of GLOBE_CITIES) {
      const h = heat.get(city.id) ?? 0;
      markers.push({
        location: city.location,
        size: 0.03,
        color:
          h > 0
            ? mixColor(RANGE_COLORS.marker, RANGE_COLORS.hubHot, smooth(h))
            : RANGE_COLORS.marker,
        id: city.id,
      });
    }
    if (drill && drill.phase !== "neutralized") {
      markers.push({
        location: drill.origin.location,
        size: 0.05,
        color: RANGE_COLORS.threat,
        id: `${drill.id}-origin`,
      });
    }
    return markers;
  }

  function takeEvents() {
    const out = events;
    events = [];
    return out;
  }

  return {
    step,
    buildArcs,
    buildMarkers,
    takeEvents,
    markersVersion: () => version,
    neutralizedCount: () => neutralized,
  };
}

type GlobeDragApi = {
  grab: (e: { clientX: number }) => void;
  dragTo: (e: { clientX: number }) => void;
  release: () => void;
};

const HUD_TONES = { CALM: "calm", ALERT: "alert", ENGAGE: "engage" } as const;

const GlobeScene = forwardRef<GlobeDragApi>(function GlobeScene(_, ref) {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phi = useRef(-110);
  const speed = useRef(6);
  const drag = useRef({ active: false, lastX: 0, lastT: 0, vel: 0 });
  const visible = useRef(true);
  const size = useRef({ width: 0, height: 0 });
  const markersVersion = useRef(-1);
  const chipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hud, setHud] = useState<{ tone: string; text: string }>({
    tone: HUD_TONES.CALM,
    text: "ALL SECTORS NOMINAL",
  });
  const [alarm, setAlarm] = useState(false);
  const [count, setCount] = useState(0);
  const [chip, setChip] = useState<{ id: string; label: string; clearing: boolean } | null>(null);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [supportsAnchors] = useState(
    () =>
      typeof window !== "undefined" &&
      !!(
        window.CSS &&
        (CSS as unknown as { supports?: (a: string, b: string) => boolean }).supports?.(
          "position-anchor",
          "--cobe-x",
        )
      ),
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const sim = createRangeSim({ reducedMotion });
    if (reducedMotion) {
      speed.current = 0;
      setHud({ tone: HUD_TONES.CALM, text: "NETWORK STANDBY" });
    }
    let globe: { update: (cfg: Record<string, unknown>) => void; destroy: () => void };
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: 2,
        width: canvas.clientWidth || 440,
        height: canvas.clientHeight || 440,
        phi: (Math.PI / 180) * -110,
        theta: 0.26,
        dark: 1,
        diffuse: 1.2,
        scale: 0.8,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: [0.36, 0.62, 0.88],
        markerColor: RANGE_COLORS.marker,
        glowColor: [0.2, 0.38, 0.6],
        markers: sim.buildMarkers(),
        arcs: sim.buildArcs(),
        arcColor: RANGE_COLORS.threat,
        arcWidth: 1,
        arcHeight: 0.12,
        markerElevation: 0.05,
      });
    } catch {
      return;
    }
    markersVersion.current = sim.markersVersion();

    const onEvent = (list: RangeEvent[]) => {
      for (const ev of list) {
        if (ev.type === "drill-detected") {
          setAlarm(true);
          setHud({ tone: HUD_TONES.ALERT, text: `INTRUSION DRILL · ${ev.label} → HQ` });
          setChip({ id: ev.id, label: ev.label, clearing: false });
        } else if (ev.type === "drill-engaged") {
          setHud({ tone: HUD_TONES.ENGAGE, text: `ENGAGED · ${ev.label} — RANGE DEFENDING` });
        } else if (ev.type === "drill-neutralized") {
          setAlarm(false);
          setCount(ev.total);
          setHud({ tone: HUD_TONES.CALM, text: `NEUTRALIZED · ${ev.label} DRILL CLOSED` });
          setChip((c) => (c ? { ...c, clearing: true } : null));
          if (chipTimer.current) clearTimeout(chipTimer.current);
          chipTimer.current = setTimeout(() => setChip(null), 450);
        }
      }
    };

    let last = performance.now();
    let lastVisibleCheck = 0;
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(now - last, 48);
      last = now;
      if (document.hidden) return;
      if (!visible.current) {
        if (now - lastVisibleCheck > 2000) {
          lastVisibleCheck = now;
          const rect = canvas.getBoundingClientRect();
          visible.current = rect.bottom > 0 && rect.top < window.innerHeight;
        }
        if (!visible.current) return;
      }
      if (!drag.current.active) {
        speed.current += ((reducedMotion ? 0 : 6) - speed.current) * (1 - Math.exp(-dt / 1100));
        phi.current = (phi.current + speed.current * (dt / 1000)) % 360;
      }
      sim.step(dt);
      const events = sim.takeEvents();
      if (events.length) onEvent(events);
      const update: Record<string, unknown> = {
        phi: phi.current * (Math.PI / 180),
        arcs: sim.buildArcs(),
      };
      const { clientWidth, clientHeight } = canvas;
      if (
        clientWidth &&
        clientHeight &&
        (clientWidth !== size.current.width || clientHeight !== size.current.height)
      ) {
        update.width = clientWidth;
        update.height = clientHeight;
        size.current = { width: clientWidth, height: clientHeight };
      }
      if (sim.markersVersion() !== markersVersion.current) {
        update.markers = sim.buildMarkers();
        markersVersion.current = sim.markersVersion();
      }
      globe.update(update);
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    if (sceneRef.current) io.observe(sceneRef.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      if (chipTimer.current) clearTimeout(chipTimer.current);
      globe.destroy();
    };
  }, [reducedMotion]);

  useImperativeHandle(
    ref,
    () => ({
      grab: (e) => {
        drag.current = { active: true, lastX: e.clientX, lastT: performance.now(), vel: 0 };
      },
      dragTo: (e) => {
        const d = drag.current;
        if (!d.active) return;
        const now = performance.now();
        const dx = (e.clientX - d.lastX) * 0.35;
        phi.current = (phi.current + dx) % 360;
        const vel = (dx / Math.max(now - d.lastT, 1)) * 1000;
        d.vel = d.vel * 0.75 + vel * 0.25;
        d.lastX = e.clientX;
        d.lastT = now;
      },
      release: () => {
        const d = drag.current;
        if (d.active) {
          d.active = false;
          speed.current = reducedMotion ? 0 : Math.max(-320, Math.min(320, d.vel));
        }
      },
    }),
    [reducedMotion],
  );

  return (
    <div ref={sceneRef} className={`hero__globe-scene cobe-scene${alarm ? " is-alarm" : ""}`}>
      <div className="cobe-glass" aria-hidden="true" />
      <canvas
        className="cobe-globe"
        ref={canvasRef}
        aria-label="Cyberpro Global live network globe"
      />
      {supportsAnchors && (
        <>
          {GLOBE_CITIES.map((city) => (
            <span
              key={city.id}
              className="cobe-beacon"
              aria-hidden="true"
              style={
                {
                  "--beacon-anchor": `--cobe-${city.id}`,
                  "--beacon-visibility": `var(--cobe-visible-${city.id}, 0)`,
                } as React.CSSProperties
              }
            >
              {city.label}
            </span>
          ))}
          <span
            className="cobe-beacon cobe-beacon--hq"
            aria-hidden="true"
            style={
              {
                "--beacon-anchor": "--cobe-nairobi",
                "--beacon-visibility": "var(--cobe-visible-nairobi, 0)",
              } as React.CSSProperties
            }
          >
            Nairobi · HQ
          </span>
        </>
      )}
      {supportsAnchors && chip && (
        <div
          className={`cobe-chip${chip.clearing ? " is-clearing" : ""}`}
          aria-hidden="true"
          style={
            {
              "--chip-anchor": `--cobe-arc-${chip.id}`,
              "--chip-visibility": chip.clearing ? "0" : `var(--cobe-visible-arc-${chip.id}, 0)`,
            } as React.CSSProperties
          }
        >
          <b>DRILL</b>
          {chip.label}
        </div>
      )}
      <div className="cobe-hud" aria-hidden="true">
        <span className="cobe-hud__feed">
          <i className="cobe-hud__dot" />
          GLOBAL OPS · LIVE
        </span>
        <span className={`cobe-hud__event is-${hud.tone}`}>{hud.text}</span>
        <span className="cobe-hud__count">
          NEUTRALIZED <b>{String(count).padStart(3, "0")}</b>
        </span>
      </div>
      <div className="hero__globe-network-brand cobe-brand">
        <img src="/assets/logo-blue.png" alt="Cyberpro Global" />
      </div>
    </div>
  );
});

const HERO_AUDIENCES = [
  {
    key: "enterprises",
    label: "Enterprises",
    desc: "Cybersecurity, cloud and AI capabilities that protect digital assets and power confident growth.",
    cta: "Explore Solutions",
    to: "/cybersecurity",
  },
  {
    key: "government",
    label: "Government",
    desc: "Security and resilience for public services and critical national infrastructure — from strategy to operations.",
    cta: "Government Solutions",
    to: "/industries",
  },
  {
    key: "saccos",
    label: "SACCOs",
    desc: "GRC strategy and compliance built for Kenyan SACCOs — from obligation to confident action.",
    cta: "SACCO Solutions",
    to: "/sacco-grc",
  },
];

function HeroNova() {
  const [audience, setAudience] = useState("enterprises");
  const globe = useRef<GlobeDragApi | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const linksSvgRef = useRef<SVGSVGElement | null>(null);
  const noteRefs = useRef<(HTMLDivElement | null)[]>([]);
  const active = HERO_AUDIENCES.find((a) => a.key === audience) ?? HERO_AUDIENCES[0];

  useEffect(() => {
    const svg = linksSvgRef.current;
    const wrap = wrapRef.current;
    if (!svg || !wrap) return;
    const lines = Array.from(svg.querySelectorAll("line"));
    const gradients = Array.from(svg.querySelectorAll("linearGradient"));
    const update = () => {
      const box = svg.parentElement!.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      svg.setAttribute("width", String(box.width));
      svg.setAttribute("height", String(box.height));
      const wrapRect = wrap.getBoundingClientRect();
      const cx = wrapRect.left - box.left + wrapRect.width / 2;
      const cy = wrapRect.top - box.top + wrapRect.height / 2;
      noteRefs.current.forEach((note, i) => {
        const line = lines[i];
        const grad = gradients[i];
        if (!note || !line) return;
        const r = note.getBoundingClientRect();
        const x = (i === 0 ? r.right - box.left : r.left - box.left) as number;
        const y = r.top - box.top + r.height / 2;
        const dx = cx - x;
        const dy = cy - y;
        const len = Math.hypot(dx, dy) || 1;
        const brand = wrap.querySelector(".cobe-brand");
        const inset = brand ? brand.getBoundingClientRect().width / 2 + 2 : 24;
        const x2 = cx - (dx / len) * inset;
        const y2 = cy - (dy / len) * inset;
        line.setAttribute("x1", x.toFixed(1));
        line.setAttribute("y1", y.toFixed(1));
        line.setAttribute("x2", x2.toFixed(1));
        line.setAttribute("y2", y2.toFixed(1));
        if (grad) {
          grad.setAttribute("x1", x.toFixed(1));
          grad.setAttribute("y1", y.toFixed(1));
          grad.setAttribute("x2", x2.toFixed(1));
          grad.setAttribute("y2", y2.toFixed(1));
        }
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section className="hero-nova" aria-label="Cyberpro Global introduction">
      <div className="hero-nova__atmos" aria-hidden="true">
        <span className="hero-nova__grain" />
      </div>
      <div className="container hero-nova__layout">
        <div className="hero-nova__content">
          <h1 className="hero-nova__title">
            Shaping the Future of{" "}
            <span className="hero-nova__title-accent">Intelligent Technology and Security</span>
          </h1>
          <p className="hero-nova__sub">
            Integrated cybersecurity, technology and AI solutions that help organizations protect
            digital assets, innovate with confidence and build lasting resilience.
          </p>
          <div className="hero-nova__audiences" aria-label="Choose your path">
            {HERO_AUDIENCES.map((a) => (
              <button
                key={a.key}
                type="button"
                className={`hero-nova__audience-btn${audience === a.key ? " hero-nova__audience-btn--active" : ""}`}
                onClick={() => setAudience(a.key)}
                aria-pressed={audience === a.key}
              >
                {a.label}
              </button>
            ))}
          </div>
          <p key={active.key} className="hero-nova__audience-desc">
            {active.desc}
          </p>
          <div className="hero-nova__actions">
            <Link href={active.to} className="btn btn-primary btn-lg">
              {active.cta} <HeroArrow />
            </Link>
            <Link href="/contact" className="btn hero-nova__btn-ghost btn-lg">
              <HeroBuilding /> Talk to our team
            </Link>
          </div>
        </div>
        <div className="hero-nova__visual">
          <div className="hero__globe-panel">
            <div
              ref={wrapRef}
              className="hero__globe-wrap"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                globe.current?.grab(e);
              }}
              onPointerMove={(e) => globe.current?.dragTo(e)}
              onPointerUp={() => globe.current?.release()}
              onPointerCancel={() => globe.current?.release()}
            >
              <GlobeScene ref={globe} />
            </div>
            <span className="hero__globe-values-rule" aria-hidden="true" />
            <div className="hero__globe-values" aria-label="Technology, Security, Resilience">
              <span className="hero__globe-values-word hero__globe-values-word--tech">
                Technology
              </span>
              <i aria-hidden="true" />
              <span className="hero__globe-values-word hero__globe-values-word--sec">Security</span>
              <i aria-hidden="true" />
              <span className="hero__globe-values-word hero__globe-values-word--res">
                Resilience
              </span>
            </div>
            <div className="hero__globe-notes" aria-label="Cyberpro Global at a glance">
              <svg className="hero__globe-notes-links" aria-hidden="true" ref={linksSvgRef}>
                <defs>
                  {[0, 1, 2].map((i) => (
                    <linearGradient
                      key={i}
                      id={`fig-link-${i}`}
                      gradientUnits="userSpaceOnUse"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="0"
                    >
                      <stop offset="0" stopColor="rgba(148, 190, 233, 0.6)" />
                      <stop offset="1" stopColor="rgba(148, 190, 233, 0.14)" />
                    </linearGradient>
                  ))}
                </defs>
                {[0, 1, 2].map((i) => (
                  <line
                    key={i}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="0"
                    stroke={`url(#fig-link-${i})`}
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                ))}
              </svg>
              <div
                className="hero__globe-note hero__globe-note--outcomes"
                ref={(el) => {
                  noteRefs.current[0] = el;
                }}
              >
                <p className="hero__globe-note-figure">
                  <b>45</b>
                  <span>+</span>
                </p>
                <p className="hero__globe-note-copy">
                  <strong>Partner organizations</strong>
                  <small>Governments, universities &amp; enterprises</small>
                </p>
              </div>
              <div
                className="hero__globe-note hero__globe-note--partners"
                ref={(el) => {
                  noteRefs.current[1] = el;
                }}
              >
                <p className="hero__globe-note-figure">
                  <b>24</b>
                  <span>/7</span>
                </p>
                <p className="hero__globe-note-copy">
                  <strong>Security operations</strong>
                  <small>Detection &amp; response that never closes</small>
                </p>
              </div>
              <div
                className="hero__globe-note hero__globe-note--labs"
                ref={(el) => {
                  noteRefs.current[2] = el;
                }}
              >
                <p className="hero__globe-note-figure">
                  <b>12</b>
                </p>
                <p className="hero__globe-note-copy">
                  <strong>Global locations</strong>
                  <small>Nairobi HQ · delivering worldwide</small>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="hero-nova__featured" aria-label="Featured capabilities">
          <Link
            href="/compliance-as-a-service"
            className="hero-nova__fcard hero-nova__fcard--event"
          >
            <span className="hero-nova__fcard-sweep" aria-hidden="true" />
            <span className="hero-nova__fcard-thumb hero-nova__fcard-thumb--icon">
              <HeroShield />
            </span>
            <span className="hero-nova__fcard-copy">
              <span className="hero-nova__fcard-status">
                <i aria-hidden="true" />
                SERVICE · MANAGED
              </span>
              <strong>Compliance as a Service</strong>
              <span>Monitoring, reporting &amp; recurring testing</span>
            </span>
            <span className="hero-nova__fcard-cta">
              <HeroArrow size={15} />
            </span>
          </Link>
          <Link href="/incident-handling" className="hero-nova__fcard hero-nova__fcard--course">
            <span className="hero-nova__fcard-sweep" aria-hidden="true" />
            <span className="hero-nova__fcard-thumb hero-nova__fcard-thumb--icon">
              <HeroServer />
            </span>
            <span className="hero-nova__fcard-copy">
              <span className="hero-nova__fcard-status">
                <i aria-hidden="true" />
                IR · ALWAYS ON
              </span>
              <strong>Incident Handling</strong>
              <span>
                Detect, respond and recover
                <i className="hero-nova__fcursor" aria-hidden="true" />
              </span>
            </span>
            <span className="hero-nova__fcard-cta">
              <HeroArrow size={15} />
            </span>
          </Link>
          <Link href="/research" className="hero-nova__fcard hero-nova__fcard--lab">
            <span className="hero-nova__fcard-sweep" aria-hidden="true" />
            <span className="hero-nova__fcard-thumb hero-nova__fcard-thumb--icon">
              <HeroFlask />
            </span>
            <span className="hero-nova__fcard-copy">
              <span className="hero-nova__fcard-status">
                <i aria-hidden="true" />
                RESEARCH · ONGOING
              </span>
              <strong>Research &amp; Innovation</strong>
              <span>Applied cyber defense &amp; AI safety</span>
            </span>
            <span className="hero-nova__fcard-cta">
              <HeroArrow size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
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
    <div className={`header-wrap${scrolled ? " scrolled" : " over-hero"}`}>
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
          <Link href="/network-security">Network security</Link>
          <Link href="/cloud-security">Cloud security</Link>
          <Link href="/compliance-as-a-service">Compliance as a Service</Link>
          <Link href="/red-teaming">Red teaming</Link>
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
      <HeroNova />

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
              <div className="why-marks" aria-label="What we see">
                <span>Technology</span>
                <span>Risk</span>
                <span>People</span>
                <span>Possibility</span>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <Link href="/company" className="text-link light">
                How we work <Arrow />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={250} className="why-visual">
            <Radar />
            <small>Continuous threat monitoring</small>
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
            <a href="tel:+254758500500" className="contact-channel">
              <Icon name="phone" />
              +254 758 500 500
            </a>
            <a href="tel:+254759500500" className="contact-channel">
              <Icon name="phone" />
              +254 759 500 500
            </a>
          </Reveal>
          <Reveal delay={200}>
            <p className="contact-note">
              For urgent incident support, call us directly — our analysts respond around the clock.
            </p>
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

const chartTickColor = "#ffffff";
const chartGridColor = "rgba(255, 255, 255, 0.08)";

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
        backgroundColor: ["#fe011c", "#ff5f6f", "#ff8f9b", "#ffc0c7"],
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
      { label: "Cygnus Scan Base ($)", data: [5000, 8000, 12500], backgroundColor: "#7dd3fc" },
      {
        label: "Transaction Monitoring Base ($)",
        data: [20000, 30000, 40000],
        backgroundColor: "#7da2ff",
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
    plugins: { legend: { labels: { color: "#ffffff", font: { size: 11 } } } },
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
        ticks: { color: "#ffffff", font: { size: 10 } },
        grid: { display: false },
        title: { display: true, text: "Rev Share %", color: "#ffffff", font: { size: 10 } },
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
        borderColor: "#a0b0c0",
        backgroundColor: "rgba(160, 176, 192, 0.16)",
        pointBackgroundColor: "#a0b0c0",
      },
      {
        label: "Cygnus Continuous GRC",
        data: [90, 100, 95, 95, 100, 95],
        borderColor: "#7dd3fc",
        backgroundColor: "rgba(125, 211, 252, 0.2)",
        pointBackgroundColor: "#7dd3fc",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#ffffff", font: { size: 11 } } } },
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
        backgroundColor: ["#fe011c", "#10b981"],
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
        <span className="grc-field-label">Product modules</span>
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
  const failures = [
    {
      num: "KSh 3.7B",
      title: "Audit signature forgery",
      text: "Forged auditor signatures masked losses for years.",
    },
    {
      num: "KSh 798M",
      title: "Profit overstatement",
      text: "Falsified returns funded executive bonuses and dividends.",
    },
    {
      num: "KSh 2.7B",
      title: "Irregular siphoning",
      text: "Unapproved disbursements drained the Central Finance Fund.",
    },
  ];
  const mandates = [
    {
      icon: "bank",
      title: "SASRA ICT Directives",
      color: "c-azure",
      items: [
        "10% bank guarantee on paybill float vendors",
        "Personal officer liability for vendor contracts",
        "24/7 threat monitoring — holidays included",
      ],
    },
    {
      icon: "file",
      title: "FRC goAML Mandates",
      color: "c-blue",
      items: [
        "XML schema v5.0.2 — 6-level node nesting",
        "CTR reporting for transactions ≥ USD 15,000",
        "STR filing within 2 days of suspicion",
      ],
    },
    {
      icon: "shield",
      title: "Privacy & Consumer Protection",
      color: "c-emerald",
      items: [
        "ODPC statutory fines up to KSh 5M",
        "AI credit-decision bias audits before deployment",
        "Legal burden to reverse mistaken transactions",
      ],
    },
  ];
  const flow = [
    ["Ingest", "CBS & paybill stream capture"],
    ["Detect", "USD 15K CTR & anomaly rules"],
    ["Sanitize", "ID & entity formatting"],
    ["Build", "UNODC v5.0.2 XML tree"],
    ["File", "Direct to FRC gateway"],
  ];
  const taifa = [
    ["Manual paper-based KYC verification", "OCR/ICR ingestion mapped to member CBS profiles"],
    ["Disjointed data across 18 branches & FOSA", "Central relational integrity for goAML filing"],
    ["Vulnerable to insider overrides", "Immutable cryptographic audit ledger"],
  ];
  return (
    <main className="grc-main">
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow light">
            Enterprise &amp; SMEs · Kenya Financial Sector Intelligence
          </span>
          <h1>
            GRC intelligence for <em>Kenyan SACCOs.</em>
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p>
            Bank-grade governance, automated compliance and continuous surveillance — engineered for
            SASRA, FRC and ODPC mandates.
          </p>
        </Reveal>
      </section>

      <nav className="grc-nav" aria-label="SACCO GRC page sections">
        <a href="#grc-overview">Overview</a>
        <a href="#grc-kussco">The Crisis</a>
        <a href="#grc-regulatory">Mandates</a>
        <a href="#grc-revenue">Partner Model</a>
        <a href="#grc-taifa">Taifa</a>
        <a href="#grc-compare">The Edge</a>
      </nav>

      <section className="grc-kpis" id="grc-overview">
        <div className="grc-container grc-stats">
          <div className="grc-stat">
            <small>Regulated sector assets</small>
            <b className="c-azure">KSh 1.21T</b>
            <span>SASRA-regulated DT-SACCOs</span>
          </div>
          <div className="grc-stat">
            <small>Member deposits</small>
            <b className="c-blue">KSh 832.7B</b>
            <span>FOSA &amp; digital accounts</span>
          </div>
          <div className="grc-stat">
            <small>KUSSCO fraud loss</small>
            <b className="c-crimson">KSh 13.3B</b>
            <span>Systemic audit failure</span>
          </div>
          <div className="grc-stat">
            <small>STR prep time</small>
            <b className="c-emerald">-97%</b>
            <span>Via Cygnus automation</span>
          </div>
        </div>
      </section>

      <section className="grc-section" id="grc-kussco">
        <div className="grc-container">
          <Reveal>
            <div className="grc-sec">
              <span className="eyebrow light">01 — The crisis</span>
              <h2>
                What <em>KSh 13.3B</em> of governance failure looks like.
              </h2>
              <p>
                Manual controls, forged signatures and spreadsheet audits — the KUSSCO collapse is
                the sector's clearest warning.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-crimson">
                  <Icon name="trending" className="grc-h3-ico" /> Contagion: affiliate write-off
                  exposure
                </h3>
                <p>
                  KUSSCO's collapse forced affiliate SACCOs to absorb severe capital write-offs
                  nationwide.
                </p>
                <div className="chart-box">
                  <ChartCanvas config={kusscoChart} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-crimson">
                  <Icon name="warn" className="grc-h3-ico" /> Anatomy of the failure
                </h3>
                <div className="grc-fail">
                  {failures.map((f) => (
                    <div className="grc-fail-row" key={f.title}>
                      <span className="grc-fail-icon">
                        <Icon name="warn" />
                      </span>
                      <div className="grc-fail-body">
                        <b>{f.num}</b>
                        <strong>{f.title}</strong>
                        <span>{f.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grc-section" id="grc-regulatory">
        <div className="grc-container">
          <Reveal>
            <div className="grc-sec">
              <span className="eyebrow light">02 — The mandates</span>
              <h2>
                Three regulators. <em>One compliance engine.</em>
              </h2>
              <p>SASRA, FRC and ODPC now mandate technology-grade controls — not paperwork.</p>
            </div>
          </Reveal>
          <div className="grc-grid-3">
            {mandates.map((m) => (
              <Reveal key={m.title} delay={100}>
                <div className="grc-card">
                  <span className="grc-card-ico">
                    <Icon name={m.icon} />
                  </span>
                  <h3 className={m.color}>{m.title}</h3>
                  <div className="grc-chips">
                    {m.items.map((item) => (
                      <span className="grc-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="grc-card">
              <h3 className="c-azure">
                <Icon name="clock" className="grc-h3-ico" /> goAML automated validation pipeline
              </h3>
              <div className="grc-flow">
                {flow.map(([title, text], i) => (
                  <div className="grc-flow-step" key={title}>
                    <span className="grc-flow-num">0{i + 1}</span>
                    <b>{title}</b>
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
            <div className="grc-sec">
              <span className="eyebrow light">03 — The model</span>
              <h2>
                Recurring revenue, <em>tiered by SACCO size.</em>
              </h2>
              <p>
                Up to 30% revenue share on licenses and renewals — plus 10–20% on implementation.
                Crowe Mak Technology delivers Cygnus GRC through Channel Partners such as Cyberpro
                Global.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-blue">
                  <Icon name="trending" className="grc-h3-ico" /> Base license fees &amp; commission
                  split
                </h3>
                <div className="chart-box">
                  <ChartCanvas config={partnerChart} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-azure">
                  <Icon name="calc" className="grc-h3-ico" /> Deal revenue calculator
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
            <div className="grc-sec">
              <span className="eyebrow light">04 — The proof</span>
              <h2>
                Taifa SACCO: 150,000 members, <em>one command view.</em>
              </h2>
              <p>
                KSh 5.78B in assets across 18 branches — a flagship deployment target for document
                automation, watchlist screening and GRC surveillance.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="grc-card">
              <div className="grc-vs-head">
                <span>Today's bottleneck</span>
                <span aria-hidden="true"></span>
                <span>With Cygnus</span>
              </div>
              {taifa.map(([problem, solution]) => (
                <div className="grc-vs-row" key={problem}>
                  <div className="grc-vs-problem">
                    <span className="grc-vs-x">
                      <Icon name="x" />
                    </span>
                    {problem}
                  </div>
                  <span className="grc-vs-arrow" aria-hidden="true">
                    →
                  </span>
                  <div className="grc-vs-solution">
                    <span className="grc-vs-check">
                      <Icon name="check" />
                    </span>
                    {solution}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grc-section" id="grc-compare">
        <div className="grc-container">
          <Reveal>
            <div className="grc-sec">
              <span className="eyebrow light">05 — The edge</span>
              <h2>
                Identity checks are <em>not compliance.</em>
              </h2>
              <p>
                IPRS answers who a person is — once. Cygnus watches what they do — continuously.
              </p>
            </div>
          </Reveal>
          <div className="grc-grid-2">
            <Reveal delay={100}>
              <div className="grc-card">
                <h3 className="c-azure">
                  <Icon name="warn" className="grc-h3-ico" /> Capability matrix: IPRS vs Cygnus
                </h3>
                <div className="chart-box">
                  <ChartCanvas config={radarChart} />
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grc-card">
                <h3 className="c-azure">
                  <Icon name="clock" className="grc-h3-ico" /> STR prep: 8 hours vs 15 minutes
                </h3>
                <div className="chart-box">
                  <ChartCanvas config={timeChart} />
                </div>
                <div className="grc-quote">
                  Cygnus sits on top of IPRS and CBS data streams — eliminating human error,
                  automating goAML XML generation and guaranteeing SASRA &amp; FRC compliance.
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
      </div>
    </main>
  );
}

/* ---------- about page (content from cyberproglobal.com/about) ---------- */

type TeamMember = { name: string; role: string; creds?: string };

function AboutPage() {
  const commitments = [
    {
      title: "Hands-on Labs First",
      text: "95% of our syllabus maps to sandbox terminals and topology builds.",
    },
    {
      title: "Accreditation Mapping",
      text: "Curriculums prepare students for Cisco, EC-Council, and AWS certifications.",
    },
    {
      title: "Mentorship Guarantee",
      text: "Weekly calls with active tech leads from major enterprises.",
    },
  ];
  const chapters = [
    {
      title: "The Mission",
      text: "Bridging the gap between exponential technology and practical education.",
    },
    {
      title: "The Academy",
      text: "Certification-aligned programs across security, cloud, AI, and governance.",
    },
    {
      title: "The Labs",
      text: "Live-fire sandbox environments where practice beats theory.",
    },
    {
      title: "The Community",
      text: "Learners, partners, and researchers building Africa’s digital resilience together.",
    },
  ];
  const pillars = [
    {
      title: "Security Advisory & Operations",
      text: "Governance, risk and compliance advisory, security assessments and round-the-clock operations for enterprises, government agencies and regulated institutions — including SACCOs supervised under SASRA directives.",
    },
    {
      title: "Technology & Engineering",
      text: "Software engineering, cloud infrastructure and AI & data platforms designed, built and operated with security as a first requirement — not an afterthought.",
    },
    {
      title: "Research & Innovation",
      text: "Applied research across cyber-range simulation, threat intelligence and machine learning — tested in our own labs and folded back into curriculum and client practice.",
    },
    {
      title: "The Academy",
      text: "Certification-aligned programmes across cybersecurity, cloud, AI and governance, taught hands-on in live-fire sandbox labs by instructors who practise what they teach.",
    },
  ];
  const values = [
    {
      num: "01",
      title: "Technical Integrity",
      text: "We deliver realistic labs that challenge student capacities rather than simple certificates of attendance.",
      practice: "95% of the syllabus maps to sandbox terminals and live topologies.",
    },
    {
      num: "02",
      title: "Inclusive Growth",
      text: "We dedicate scholarship portions and entry points to bridge gender gaps in cybersecurity and machine learning.",
      practice: "Scholarship portions and beginner-friendly entry points in every intake.",
    },
    {
      num: "03",
      title: "Global Outlook",
      text: "Our training modules mirror curriculum standards expected by major international employers.",
      practice: "Curriculum mapped to Cisco, EC-Council, and AWS certification paths.",
    },
  ];
  const team: TeamMember[] = [
    { name: "John Mutunga", role: "CEO & Founder, Cyberpro Global" },
    { name: "Preston Odera", role: "Executive Chairman" },
    {
      name: "Orifah W. Wydler Peter",
      role: "Director, Cyberpro",
      creds: "MSC ITM, ITIL, PRINCE2, CEH, CISM, CHFI, CISA",
    },
    {
      name: "Benta Kamau",
      role: "Director, AI Strategy, Governance & Digital Risk",
      creds: "LLB, PGDL",
    },
    { name: "Martine Osike", role: "Chief Technology Officer" },
    { name: "Christian Munene", role: "Lead Strategist" },
    { name: "Matthew Mwakoma", role: "Center Manager, Daystar University" },
    { name: "Jennifer Mutave", role: "Marketing Lead" },
    { name: "Sandra Mukami", role: "Communications & Public Relations" },
    { name: "Emmaculate Chepkoech", role: "UON Branch Manager" },
    { name: "Emmanuel Kiptum", role: "IT Business Analyst" },
    { name: "Mwera M. Alex", role: "Cybersecurity & AI Instructor" },
  ];
  const initials = (name: string) =>
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
  return (
    <main>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow light">Our Mission &amp; Leadership</span>
          <h1>
            Establishing Africa&rsquo;s premier technology academy with global standards of training
            excellence.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <div className="about-hero-stats">
            <div>
              <b>45+</b>
              <span>Partner organizations</span>
            </div>
            <div>
              <b>1,500+</b>
              <span>Learners trained</span>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="page-overview section">
        <Reveal>
          <span className="eyebrow">Our purpose</span>
          <h2>
            Why Cyberpro Global <em>exists.</em>
          </h2>
        </Reveal>
        <div>
          <Reveal delay={100}>
            <p className="lead">
              Technology is developing at an exponential rate, yet practical education remains
              isolated. Cyberpro Global bridges this divide — sandbox-centric, certification-aligned
              training that produces job-ready specialists who can think analytically, secure
              enterprise infrastructure and lead regional technology hubs.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">
              From Nairobi, that practical idea has grown into an integrated cybersecurity,
              technology, research and professional development organization — working with the
              enterprises, governments and SACCOs that must defend real systems, real money and real
              people. The loop is deliberate: every engagement sharpens what we teach, every cohort
              strengthens the organizations we serve, and applied research keeps both ahead of the
              threat.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="page-overview section">
        <Reveal>
          <span className="eyebrow">Mission &amp; vision</span>
        </Reveal>
        <Reveal className="about-mv" delay={120}>
          <div>
            <small>Our mission</small>
            <p>
              To close the gap between exponential technology and practical human capability —
              producing job-ready specialists, resilient systems and applied research that let
              African organizations operate with confidence.
            </p>
          </div>
          <div>
            <small>Our vision</small>
            <p>
              An Africa that secures its own digital future — defended by professionals trained to
              global standards, on infrastructure engineered to last, by teams that never stop
              learning.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <Reveal>
          <span className="eyebrow">What we do</span>
          <h2>
            One organization, <em>four connected practices.</em>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="lead">
            Advisory, engineering, research and education — each practice strengthening the other
            three.
          </p>
        </Reveal>
        <Reveal className="about-pillars" delay={160}>
          {pillars.map((p, i) => (
            <div className="about-pillar" key={p.title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="page-capabilities section">
        <Reveal>
          <span className="eyebrow">Our commitments</span>
        </Reveal>
        <Reveal className="capabilities-grid" delay={120}>
          {commitments.map((c, i) => (
            <article key={c.title}>
              <span>0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="dark-section section">
        <Reveal>
          <span className="eyebrow light">The Cyberpro story</span>
          <h2>
            Four chapters, one <em>mission.</em>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="about-story-lead">
            How a practical idea became Africa&rsquo;s training ground for defenders.
          </p>
        </Reveal>
        <Reveal className="principles" delay={160}>
          {chapters.map((c, i) => (
            <article className="principle" key={c.title}>
              <span className="mono-num">0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="page-capabilities section">
        <Reveal>
          <span className="eyebrow">Core values</span>
          <h2>
            What drives our <em>work.</em>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="lead">
            Three commitments that show up in every syllabus, intake, and partnership.
          </p>
        </Reveal>
        <Reveal className="capabilities-grid about-values" delay={160}>
          {values.map((v) => (
            <article key={v.title}>
              <span>{v.num}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <div className="about-practice">
                <small>In practice</small>
                <span>{v.practice}</span>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="section">
        <Reveal>
          <span className="eyebrow">Academy faculty</span>
          <h2>
            Led by industry <em>professionals.</em>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="lead">
            Learn from certified instructors, researchers, and active cloud security directors.
          </p>
        </Reveal>
        <Reveal className="about-team" delay={160}>
          {team.map((m) => (
            <article key={m.name}>
              <span className="about-avatar" aria-hidden="true">
                {initials(m.name)}
              </span>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
              {m.creds && <small>{m.creds}</small>}
            </article>
          ))}
        </Reveal>
      </section>

      <section className="final-cta">
        <Reveal>
          <span className="eyebrow light">Work with us</span>
        </Reveal>
        <Reveal delay={80}>
          <h2>
            Build capability that <em>lasts.</em>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p>
            Advisory, engineering, research or training — start a conversation with the team in
            Nairobi.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="actions">
            <Link href="/contact" className="button primary">
              Talk to our team <Arrow />
            </Link>
            <Link href="/academy" className="button white">
              Explore the Academy <Arrow />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

/* ---------- standard interior page ---------- */

function withEm(s: string) {
  const i = s.indexOf("*");
  if (i === -1) return s;
  return (
    <>
      {s.slice(0, i)}
      <em>{s.slice(i + 1).replace(/\*/g, "")}</em>
    </>
  );
}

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
          <h2>{withEm(data.approachTitle)}</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="lead">{data.approach}</p>
        </Reveal>
      </section>
      <section className="page-capabilities section">
        <Reveal>
          <span className="eyebrow">Core capabilities</span>
        </Reveal>
        <Reveal className="capabilities-grid" delay={120}>
          {data.items.map((item, i) => (
            <article key={item.title}>
              <span>0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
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
        : path === "/company" || path === "/about"
          ? "About Us · Cyberpro Global"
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
      ) : path === "/company" || path === "/about" ? (
        <AboutPage />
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
