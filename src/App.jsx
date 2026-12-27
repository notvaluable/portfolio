import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  Figma,
  Mail,
  Menu,
  MonitorSmartphone,
  Send,
  Sparkles,
  X,
  GraduationCap,
  MapPin,
  CalendarDays,
  Linkedin,
  Github,
  MessageCircle,
  Layers3,
  Palette,
  ShoppingBag,
  HeartPulse,
  ShoppingCart,
  Zap,
} from "lucide-react";

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

const skillGroups = [
  {
    title: "Salesforce Marketing Cloud",
    description: "Marketing automation and campaign development",
    icon: Zap,
    skills: [
      "Salesforce Marketing Cloud",
      "Email Studio / ExactTarget",
      "AMPscript",
      "Data Extensions",
      "Automation Studio",
      "Journey Builder",
      "SQL",
    ],
  },
  {
    title: "Email Development",
    description: "Responsive and compatible email experiences",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "Responsive Email Development",
      "Email Personalization",
      "Email QA & Testing",
      "A/B Testing",
      "Email Deliverability",
    ],
  },
  {
    title: "Marketing Platforms",
    description: "Email marketing and automation platforms",
    icon: Layers3,
    skills: ["Klaviyo", "Mailchimp", "Marketo"],
  },
  {
    title: "Design & Testing Tools",
    description: "Design collaboration and email testing",
    icon: Palette,
    skills: ["Figma", "Canva", "Email on Acid", "Litmus"],
  },
];

const experiences = [
  {
    company: "WebMD Pvt. Ltd.",
    location: "Navi Mumbai",
    role: "Software Engineer",
    period: "July 2024 – Present",
    type: "Personalization Email Developer",
    description:
      "Developing and implementing personalized email campaigns for pharmaceutical clients using Salesforce Marketing Cloud.",
    responsibilities: [
      "Develop responsive HTML and CSS email templates from scratch.",
      "Work with Salesforce Marketing Cloud / ExactTarget, primarily Email Studio.",
      "Use AMPscript for dynamic content and email personalization.",
      "Work with Data Extensions, SQL and Automation Studio.",
      "Perform email asset checks, quality assurance and campaign testing.",
      "Support final proof setup, campaign launches and automation.",
      "Work on A/B testing and email deliverability optimization.",
    ],
    tags: ["SFMC", "AMPscript", "HTML", "CSS", "SQL"],
  },
  {
    company: "eClerx Services Ltd.",
    location: "Navi Mumbai",
    role: "Senior Analyst",
    period: "April 2023 – June 2024",
    type: "Email Developer",
    description:
      "Promoted to Senior Analyst, supporting email campaign development and implementation for the Mattel account.",
    responsibilities: [
      "Developed promotional, newsletter and transactional email templates.",
      "Built responsive HTML/CSS emails for different email clients.",
      "Worked with Klaviyo for email campaign delivery.",
      "Supported segmentation, behavioral personalization and automated journeys.",
      "Performed email testing using Email on Acid.",
      "Maintained and troubleshot existing email templates.",
      "Collaborated with design teams on custom email layouts and graphics.",
    ],
    tags: ["HTML", "CSS", "Klaviyo", "Email on Acid"],
  },
  {
    company: "eClerx Services Ltd.",
    location: "Navi Mumbai",
    role: "Analyst",
    period: "August 2021 – March 2023",
    type: "Email Developer",
    description:
      "Started as an Analyst, working on email campaign development and responsive email production.",
    responsibilities: [
      "Developed and tested email campaigns for the Mattel account.",
      "Created promotional and newsletter templates using HTML and CSS.",
      "Created email templates from scratch for Sephora.",
      "Supported A/B testing and campaign troubleshooting.",
      "Optimized email layouts for different platforms and devices.",
    ],
    tags: ["HTML", "CSS", "Email Development"],
  },
];

const projects = [
  {
    number: "01",
    category: "FASHION & LIFESTYLE",
    title: "Seasonal Sale Campaign",
    description:
      "A promotional email concept featuring a seasonal collection, product highlights, attractive offers and clear shopping calls to action.",
    type: "Promotional Email",
    icon: ShoppingBag,
    className: "fashion",
    colors: ["#f7c9ad", "#b86b4e"],
    features: ["Responsive layout", "Product sections", "Promotional CTA"],
  },
  {
    number: "02",
    category: "BEAUTY & SKINCARE",
    title: "Welcome to Your Beauty Journey",
    description:
      "A welcome email concept introducing a fictional skincare brand, its products and a special offer for new subscribers.",
    type: "Welcome Email",
    icon: HeartPulse,
    className: "beauty",
    colors: ["#f2d6df", "#b77e98"],
    features: ["Brand introduction", "Product highlights", "Welcome offer"],
  },
  {
    number: "03",
    category: "PHARMA & HEALTHCARE",
    title: "Healthcare Awareness Update",
    description:
      "A professional healthcare communication concept focused on educational content, clear information and accessible design.",
    type: "Healthcare Email",
    icon: HeartPulse,
    className: "healthcare",
    colors: ["#b9e2df", "#388c91"],
    features: ["Information hierarchy", "Accessible layout", "Responsive design"],
  },
];

const services = [
  {
    icon: Code2,
    title: "HTML Email Development",
    description:
      "Hand-coded HTML email templates designed for responsive layouts and reliable rendering.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Email Design",
    description:
      "Email experiences optimized for desktop, tablet and mobile screens.",
  },
  {
    icon: Zap,
    title: "SFMC Email Development",
    description:
      "Salesforce Marketing Cloud campaign development, AMPscript personalization and automation support.",
  },
  {
    icon: Layers3,
    title: "Email QA & Optimization",
    description:
      "Email testing, troubleshooting and compatibility improvements across major email clients.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">PK</span>
          <span>Pranay<span className="accent">.</span>Kadam</span>
        </a>

        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          {navigation.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setOpen(false)}
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            EMAIL DEVELOPER · SFMC | KLAVIYO
          </div>

          <h1>
            Building better
            <br />
            <span className="gradient-text">email experiences.</span>
          </h1>

          <p className="hero-description">
            Hi, I'm <strong>Pranay Kadam</strong>. I develop responsive,
            personalized and engaging email campaigns using HTML, CSS and
            Salesforce Marketing Cloud.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore My Work <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="button button-secondary">
              Let's Connect <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-meta">
            <span><MapPin size={15} /> India</span>
            <span><BriefcaseBusiness size={15} /> 5+ Years Experience</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="profile-card">
            <div className="profile-top">
              <span className="profile-dot" />
              <span>EMAIL_DEVELOPER.EXE</span>
              <span className="profile-menu">•••</span>
            </div>

            <div className="profile-symbol">
              <div className="symbol-circle">
                <Mail size={54} strokeWidth={1.3} />
                <span className="symbol-spark">✦</span>
              </div>
            </div>

            <div className="profile-details">
              <span className="profile-label">HELLO, I'M</span>
              <h3>Pranay Kadam</h3>
              <p>Email Developer & SFMC | KLAVIYO</p>
            </div>

            <div className="profile-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>AMPscript</span>
              <span>SFMC</span>
            </div>
          </div>

          <div className="floating-card floating-code">
            <Code2 size={17} />
            <span>Clean Code</span>
          </div>
          <div className="floating-card floating-responsive">
            <MonitorSmartphone size={17} />
            <span>Responsive</span>
          </div>
          <div className="visual-caption">DESIGN · DEVELOP · DELIVER</div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="GET TO KNOW ME"
          title="About Me"
          description="A little about my experience, approach and passion for email development."
        />

        <div className="about-grid">
          <div className="about-main">
            <span className="about-number">01 / ABOUT</span>
            <h3>
              Turning ideas into
              <span className="gradient-text"> impactful emails.</span>
            </h3>
            <p>
              I'm an Email Developer with over 5 years of experience in
              developing responsive, engaging and cross-client-compatible
              email campaigns.
            </p>
            <p>
              My expertise includes Salesforce Marketing Cloud, AMPscript,
              HTML, CSS and SQL, with hands-on experience in email
              automation, personalization, campaign development, quality
              assurance and deliverability.
            </p>
            <p>
              I have worked on email development across ecommerce, lifestyle
              and pharmaceutical environments, focusing on reliable email
              experiences for Outlook, Gmail and mobile devices.
            </p>
          </div>

          <div className="about-side">
            <div className="about-stat">
              <span className="stat-value">5+</span>
              <span className="stat-title">Years of Experience</span>
              <span className="stat-caption">Email development</span>
            </div>
            <div className="about-stat">
              <span className="stat-value">04</span>
              <span className="stat-title">Industry Areas</span>
              <span className="stat-caption">Ecommerce · Lifestyle · Pharma · Toys</span>
            </div>
            <div className="about-note">
              <Sparkles size={100} />
              <p>
                I have worked on email development across ecommerce, fashion,
                lifestyle, pharmaceutical and healthcare environments, including
                toy and product campaigns for Mattel, focusing on reliable email
                experiences for Outlook, Gmail and mobile devices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT I WORK WITH"
          title="Technical Skills"
          description="Tools, technologies and platforms I use to build and optimize email experiences."
        />

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={21} /></span>
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="MY CAREER JOURNEY"
          title="Work Experience"
          description="My professional journey in email development and marketing technology."
        />

        <div className="experience-list">
          {experiences.map((job, index) => (
            <article className="experience-card" key={`${job.company}-${job.role}`}>
              <div className="experience-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-content">
                <div className="experience-heading">
                  <div>
                    <span className="experience-type">{job.type}</span>
                    <h3>{job.role}</h3>
                    <h4>{job.company}</h4>
                  </div>
                  <span className="experience-period">
                    <CalendarDays size={14} /> {job.period}
                  </span>
                </div>

                <span className="experience-location">
                  <MapPin size={14} /> {job.location}
                </span>
                <p className="experience-description">{job.description}</p>

                <ul className="responsibilities">
                  {job.responsibilities.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} /> {item}
                    </li>
                  ))}
                </ul>

                <div className="experience-tags">
                  {job.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article className="project-card">
      <div className={`project-preview ${project.className}`}>
        <div className="preview-window">
          <div className="preview-toolbar">
            <span /><span /><span />
            <small>EMAIL PREVIEW</small>
          </div>

          <div className="preview-content">
            <div className="preview-brand">YOUR BRAND</div>
            <div className="preview-art">
              <Icon size={36} strokeWidth={1.2} />
            </div>
            <span className="preview-overline">{project.category}</span>
            <h4>{project.title}</h4>
            <div className="preview-line" />
            <div className="preview-line short" />
            <span className="preview-cta">VIEW CONCEPT</span>
          </div>
        </div>

        <span className="preview-placeholder">SAMPLE PREVIEW</span>
      </div>

      <div className="project-info">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-features">
          {project.features.map((feature) => (
            <span key={feature}><CheckCircle2 size={13} /> {feature}</span>
          ))}
        </div>
        <div className="project-footer">
          <span>{project.type}</span>
          <span className="concept-label">Personal Concept Project</span>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Portfolio Projects"
          description="Concept email projects across different industries. Actual HTML samples and live demos will be added later."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        <div className="projects-disclaimer">
          <Sparkles size={17} />
          <p>
            These are fictional concept projects for portfolio presentation.
            Actual email template previews and live HTML demos will be added
            when ready.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="HOW I CAN HELP"
          title="Services & Expertise"
          description="Email development support for businesses, agencies and marketing teams."
        />

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{index + 1}</span>
                <div className="service-icon"><Icon size={23} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ArrowUpRight className="service-arrow" size={19} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const education = [
    {
      qualification: "Bachelor of Science",
      subject: "Information Technology",
      institution: "Shree Ram College of Commerce and Science",
      year: "2019",
    },
    {
      qualification: "Higher Secondary Certificate",
      subject: "Science · Maharashtra State Board",
      institution: "Vidya Prasarak Mandal Junior College",
      year: "2016",
    },
    {
      qualification: "Secondary School Certificate",
      subject: "Maharashtra State Board",
      institution: "Goshala English Secondary School",
      year: "2014",
    },
  ];

  return (
    <section className="section section-alt" id="education">
      <div className="container">
        <SectionHeading
          eyebrow="ACADEMIC BACKGROUND"
          title="Education"
          description="My academic qualifications."
        />

        <div className="education-list">
          {education.map((item) => (
            <article className="education-card" key={item.year}>
              <div className="education-icon"><GraduationCap size={22} /></div>
              <div className="education-details">
                <span>{item.year}</span>
                <h3>{item.qualification}</h3>
                <p>{item.subject}</p>
                <small>{item.institution}</small>
              </div>
              <ArrowUpRight className="education-arrow" size={19} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-glow" />
          <div className="contact-content">
            <span className="eyebrow">LET'S WORK TOGETHER</span>
            <h2>
              Have an email project
              <br />
              <span className="gradient-text">in mind?</span>
            </h2>
            <p>
              Looking for an Email Developer or need help with responsive
              HTML email development? Let's connect and discuss your project.
            </p>

            <a href="mailto:your.email@example.com" className="button button-primary">
              <Mail size={17} /> Contact Me <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-decoration">
            <div className="contact-icon"><Send size={55} /></div>
            <span>LET'S CREATE SOMETHING GREAT</span>
          </div>
        </div>

        <div className="contact-details">
          <div>
            <span className="contact-label">EMAIL</span>
            <a href="mailto:your.email@example.com">your.email@example.com</a>
          </div>
          <div>
            <span className="contact-label">PHONE</span>
            <span>+91 XXXXX XXXXX</span>
          </div>
          <div>
            <span className="contact-label">LOCATION</span>
            <span>India</span>
          </div>
        </div>
        <div className="social-links">
  <a
    href="https://www.linkedin.com/in/prannay-kkadam/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Linkedin size={18} />
    LinkedIn
    <ArrowUpRight size={14} />
  </a>

  <a
    href="https://github.com/notvaluable"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Github size={18} />
    GitHub
    <ArrowUpRight size={14} />
  </a>
</div>
        
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="logo">
          <span className="logo-mark">PK</span>
          <span>Pranay<span className="accent">.</span></span>
        </a>
        <p>Designed & developed with care by Pranay Kadam.</p>
        <a href="#home" className="back-top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Pranay Kadam. All rights reserved.</span>
        <span>Email Developer · Salesforce Marketing Cloud</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Education />
        <Contact />
      </main>
      <Footer />
      <SpeedInsights />
      <Analytics />
    </>
  );
}
