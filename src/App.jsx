import { useEffect, useState } from 'react';
import './App.css';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#internships', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certs' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#profiles', label: 'Profiles' },
  { href: '#contact', label: 'Contact' },
];

const PROJECTS = [
  {
    title: 'AI-Powered Accident Detection Camera',
    year: '2025',
    description:
      'Low-light accident detection with GPS for live location and footage to emergency services. Real-time detection to shorten response time.',
    details:
      'Team project (Quantum Four): integrates computer vision with communication APIs for practical road safety.',
    tags: ['Python', 'OpenCV', 'YOLO', 'IP Webcam', 'Twilio', 'Google Maps API'],
    repo: 'https://github.com/mohammed123-code',
  },
  {
    title: 'PM Internship Scheme Portal (SIH 2025)',
    year: '2025',
    description:
      'Web portal for the PM Internship Scheme with role-based dashboards (students, mentors, institutes, admins), multilingual UI, and real-time form validation.',
    details:
      'OTP-based login (simulated), secure auth patterns, and a consistent government-themed accessible UI.',
    tags: ['React 18', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
    repo: 'https://github.com/mohammed123-code/SIH-2025',
  },
  {
    title: 'MERN Intern - E-Commerce',
    year: '2025-2026',
    description:
      'Full-stack e-commerce work from MERN internship: REST APIs, authentication, and CRUD flows; deployed with AWS basics.',
    details: 'Built with MongoDB, Express, React, and Node.js during internship at Better Tomorrow.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'REST', 'AWS'],
    repo: 'https://github.com/mohammed123-code/Mern-Intern-E-Commerce',
  },
];

const CERTS = [
  { title: 'HTML, CSS, & JS Essential Training', year: '2024', provider: 'LinkedIn Learning', badge: 'Web' },
  { title: 'C & C++ Training', year: '2025', provider: 'IIT Bombay', badge: 'Programming' },
  { title: 'C++ / Python / Java', year: '2025', provider: 'Skill Rack', badge: 'Programming' },
  { title: 'Agentforce Champion (Level 1 & 2)', year: '2025', provider: 'Salesforce Trailhead', badge: 'Cloud' },
];

const CODING_PROFILES = [
  {
    icon: 'fas fa-code',
    name: 'LeetCode',
    lines: ['300+ problems solved', 'Max streak 150+ days', 'Contest rating 1500+'],
    href: 'https://leetcode.com/u/mohammedcode-123/',
  },
  {
    icon: 'fas fa-laptop-code',
    name: 'GeeksforGeeks',
    lines: ['400+ coding score', '100+ problems solved'],
    href: 'https://auth.geeksforgeeks.org/user/santhumohammedm/',
  },
  {
    icon: 'fas fa-medal',
    name: 'Skill Rack',
    lines: ['1000+ problems', '5 certificates', '380+ bronzes'],
    href: 'https://skillrack.com/profile/santhumohammed',
  },
  {
    icon: 'fab fa-hackerrank',
    name: 'HackerRank',
    lines: ['4-star C Programming', 'Problem Solving certificate'],
    href: 'https://www.hackerrank.com/profile/santhumohammed_1',
  },
  {
    icon: 'fas fa-trophy',
    name: 'CodeChef',
    lines: ['50+ problems', 'Global rank 110334'],
    href: 'https://www.codechef.com/users/mohammed123_code',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setNavSolid(window.scrollY > 80);
      setShowTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className="navbar"
        style={
          navSolid
            ? {
                background: 'rgba(255, 255, 255, 0.97)',
                boxShadow: '0 2px 20px rgba(0, 0, 0, 0.08)',
              }
            : undefined
        }
      >
        <div className="nav-container">
          <div className="nav-logo">
            <a href="#home" onClick={closeMenu}>
              SM
            </a>
          </div>
          <ul className={`nav-menu${menuOpen ? ' active' : ''}`}>
            {NAV_LINKS.map(({ href, label }) => (
              <li className="nav-item" key={href}>
                <a
                  href={href}
                  className="nav-link"
                  style={navSolid ? { color: '#2c3e50' } : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={`hamburger${menuOpen ? ' active' : ''}`}
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Hi, I&apos;m Santhu Mohammed M</h1>
            <p className="hero-subtitle">
              B.E. CSE (AI/ML) - MERN stack - DSA &amp; real-world projects
            </p>
            <p className="hero-description">
              I build full-stack web apps and AI-assisted systems - from SIH portals and MERN e-commerce to
              computer-vision safety tools. Strong problem-solving habits across LeetCode, GFG, and Skill Rack.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View my work
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get in touch
              </a>
              <a
                href="https://github.com/mohammed123-code"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-profile-card">
              <div className="profile-avatar">
                <i className="fas fa-user" />
              </div>
              <div className="profile-info">
                <h3>Santhu Mohammed M</h3>
                <p>B.E. Computer Science - AI/ML</p>
                <p>Sri Eshwar College of Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I&apos;m pursuing B.E. Computer Science with AI/ML specialization (2024-2028) at Sri Eshwar College
                of Engineering. I enjoy turning ideas into working products - whether that&apos;s a hackathon-grade
                portal, a MERN internship deliverable, or an AI pipeline on the edge.
              </p>
              <p>
                I&apos;ve interned as a MERN stack developer (Better Tomorrow) and in remote sensing with GIS (Indian
                Space Academy). I care about clean APIs, responsive UI, and measurable impact (SIH second round,
                Freshathon podium).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="internships" className="internships">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="internship-grid">
            <article className="internship-card">
              <h3>MERN Stack Developer Intern</h3>
              <p className="internship-meta">Better Tomorrow - Dec 2025 to Jan 2026</p>
              <ul>
                <li>Built and deployed full-stack apps with MongoDB, Express, React, and Node.js.</li>
                <li>Authentication, CRUD, and RESTful API design.</li>
                <li>Deployment on AWS (EC2 / Amplify) with basic server configuration.</li>
                <li>Git &amp; GitHub for collaboration.</li>
              </ul>
            </article>
            <article className="internship-card">
              <h3>Remote Sensing with GIS Intern</h3>
              <p className="internship-meta">Indian Space Academy - Jan 2026</p>
              <ul>
                <li>Fundamentals of remote sensing and GIS.</li>
                <li>Satellite imagery and basic spatial analysis.</li>
                <li>Exposure to geospatial tools and mapping concepts.</li>
                <li>Use cases in environmental monitoring and urban planning.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="education" className="education">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="education-grid">
            <div className="education-card">
              <div className="education-header">
                <h3>B.E. (CSE) - AI/ML</h3>
                <span className="year">2024-2028</span>
              </div>
              <h4>Sri Eshwar College of Engineering</h4>
              <p className="gpa">CGPA: 7.78</p>
            </div>
            <div className="education-card">
              <div className="education-header">
                <h3>HSC</h3>
                <span className="year">2022-2024</span>
              </div>
              <h4>Srinivasa Vidhyalaya Matric Higher Secondary School</h4>
              <p className="percentage">87.67%</p>
            </div>
            <div className="education-card">
              <div className="education-header">
                <h3>SSLC</h3>
                <span className="year">2021-2022</span>
              </div>
              <h4>Srinivasa Vidhyalaya Matric Higher Secondary School</h4>
              <p className="percentage">84%</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            {PROJECTS.map((p) => (
              <article className="project-card" key={p.title}>
                <div className="project-header">
                  <h3>{p.title}</h3>
                  <span className="project-year">{p.year}</span>
                </div>
                <p className="project-description">{p.description}</p>
                <p className="project-details">{p.details}</p>
                <div className="tech-stack">
                  {p.tags.map((t) => (
                    <span className="tech-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                {p.repo ? (
                  <p style={{ marginTop: '1rem' }}>
                    <a href={p.repo} target="_blank" rel="noreferrer" className="profile-link">
                      Repository
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Programming</h3>
              <div className="skill-items">
                {['C', 'C++', 'Python', 'Java', 'SQL'].map((s) => (
                  <div className="skill-tag" key={s}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3>Core</h3>
              <div className="skill-items">
                {['Data Structures & Algorithms', 'OOP', 'JDBC'].map((s) => (
                  <div className="skill-tag" key={s}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3>Web</h3>
              <div className="skill-items">
                {['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React', 'Node.js', 'MongoDB'].map((s) => (
                  <div className="skill-tag" key={s}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3>Tools</h3>
              <div className="skill-items">
                {['VS Code', 'GitHub', 'MySQL Workbench', 'Eclipse', 'Canva'].map((s) => (
                  <div className="skill-tag" key={s}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="certifications" id="certifications">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <div className="certifications-timeline">
            {CERTS.map((c, i) => (
              <div className="certification-item" key={`${c.title}-${i}`}>
                <div className="cert-icon">
                  <i className="fas fa-certificate" />
                </div>
                <div className="cert-content">
                  <div className="cert-header">
                    <h3>{c.title}</h3>
                    <span className="cert-year">{c.year}</span>
                  </div>
                  <p className="cert-provider">{c.provider}</p>
                  <div className="cert-badge">{c.badge}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="achievements" className="achievements">
        <div className="container">
          <h2 className="section-title">Achievements</h2>
          <div className="achievements-content" style={{ maxWidth: '800px' }}>
            <div className="achievement-card" style={{ marginBottom: '1.5rem' }}>
              <div className="achievement-icon">
                <i className="fas fa-trophy" />
              </div>
              <div className="achievement-details">
                <h3>Freshathon 2K25 - Third place</h3>
                <p>
                  Project Expo 3.0: recognized for innovation and real-world application in the first-year project
                  track.
                </p>
              </div>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">
                <i className="fas fa-award" />
              </div>
              <div className="achievement-details">
                <h3>Smart India Hackathon (SIH) 2025</h3>
                <p>Selected for the second round at Sri Eshwar College of Engineering.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="coding-profiles" id="profiles">
        <div className="container">
          <h2 className="section-title">Coding profiles</h2>
          <div className="profiles-grid">
            {CODING_PROFILES.map((p) => (
              <div className="coding-profile-card" key={p.name}>
                <i className={p.icon} />
                <h3>{p.name}</h3>
                {p.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <a href={p.href} target="_blank" rel="noreferrer" className="profile-link">
                  View profile
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get in touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-phone" />
                <div>
                  <h3>Phone</h3>
                  <a href="tel:+919360150147" className="contact-link">
                    +91 9360150147
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope" />
                <div>
                  <h3>Email</h3>
                  <a href="mailto:santhumohammed.m2024aiml@sece.ac.in" className="contact-link">
                    santhumohammed.m2024aiml@sece.ac.in
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-file-pdf" />
                <div>
                  <h3>Resume</h3>
                  <a href="/resume.pdf" className="contact-link" target="_blank" rel="noreferrer" title="Add your PDF as frontend/public/resume.pdf">
                    Resume (PDF)
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fab fa-github" />
                <div>
                  <h3>GitHub</h3>
                  <a href="https://github.com/mohammed123-code" target="_blank" rel="noreferrer" className="contact-link">
                    mohammed123-code
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <i className="fab fa-linkedin" />
                <div>
                  <h3>LinkedIn</h3>
                  <a
                    href="https://www.linkedin.com/in/santhu-mohammed-490509328/"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link"
                  >
                    Profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Copyright {new Date().getFullYear()} Santhu Mohammed M - Built with React &amp; Vite</p>
      </footer>

      {showTop ? (
        <button
          type="button"
          className="back-to-top-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <i className="fas fa-arrow-up" />
        </button>
      ) : null}
    </>
  );
}

export default App;
