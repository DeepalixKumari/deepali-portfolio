
import { useEffect, useState } from "react";

const GITHUB_USERNAME = "DeepalixKumari";

const profile = {
  name: "Deepali Kumari",
  role: "Aspiring Software Developer",
  education: "B.Tech - Electronics & Telecommunication",
  college: "BVCOEP, Pune",
  email: "YOUR_EMAIL@gmail.com",
  github: "https://github.com/DeepalixKumari",
  linkedin: "https://linkedin.com/in/deepali-kumari-3201b9294",
  photo: "/deepali.jpg",
};

const skills = [
  "C", "C++", "Python", "Java",
  "JavaScript", "HTML", "CSS", "React",
  "SQL", "Node.js", "Express.js", "MongoDB",
  "Git", "GitHub"
];

const projects = [
  {
    name: "SkillProof AI",
    category: "AI Career Platform",
    description:
      "An AI-powered career intelligence and skill verification platform that helps candidates understand their skills and improve career readiness.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/DeepalixKumari/SkillProof-AI-Project",
  },
  {
    name: "E-commerce Website",
    category: "Web Development",
    description:
      "An e-commerce website project focused on product presentation and a simple shopping experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/DeepalixKumari",
  },
  {
    name: "Medicine Reminder",
    category: "Web Application",
    description:
      "A medicine reminder project designed to help users remember their medicine schedules.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/DeepalixKumari",
  },
  {
    name: "Calculator",
    category: "Frontend Project",
    description:
      "A calculator application for performing basic mathematical operations with a simple interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/DeepalixKumari",
  },
];

function App() {
  const [githubUser, setGithubUser] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadGithub() {
      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error("GitHub API could not load data.");
        }

        const userData = await userResponse.json();
        const repoData = await repoResponse.json();

        setGithubUser(userData);
        setRepositories(repoData);
      } catch (err) {
        console.error(err);
        setError("GitHub information is temporarily unavailable.");
      } finally {
        setLoading(false);
      }
    }

    loadGithub();
  }, []);

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">DK<span>.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#github">GitHub</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="nav-button"
        >
          Let's Connect ↗
        </a>
      </header>

      <main>

        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">

            <div className="availability">
              <span className="green-dot"></span>
              Open to opportunities
            </div>

            <p className="hello">Hello, I'm</p>

            <h1>
              Deepali <span>Kumari</span>
            </h1>

            <h2>{profile.role}</h2>

            <p className="hero-description">
              I am a B.Tech graduate passionate about software
              development, programming and emerging technologies.
              I enjoy learning new skills and building practical projects.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a
                href="/Deepali-Kumari-Resume.pdf"
                download
                className="secondary-button"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>

              <a href={`mailto:${profile.email}`}>
                Email ↗
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="image-glow"></div>

            <img
              src={profile.photo}
              alt="Deepali Kumari"
              className="profile-image"
              onError={(e) => {
                e.currentTarget.src =
                  `https://github.com/${GITHUB_USERNAME}.png`;
              }}
            />

            <div className="image-caption">
              ✦ Building my future with technology
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-card">
            <div>
              <h3>My Journey</h3>

              <p>
                I have completed my B.Tech in Electronics and
                Telecommunication from Bharati Vidyapeeth College
                of Engineering, Pune.
              </p>

              <p>
                I have learned programming languages including
                C, C++, Python, Java and JavaScript. I am also
                exploring modern web development technologies.
              </p>

              <p>
                My projects include SkillProof AI, E-commerce,
                Medicine Reminder and Calculator. I am a quick
                learner and enjoy solving problems.
              </p>
            </div>

            <div className="education-box">
              <span className="info-label">EDUCATION</span>
              <h3>{profile.education}</h3>
              <p>{profile.college}</p>
              <span className="education-icon">🎓</span>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I KNOW</p>
            <h2>Technical <span>Skills</span></h2>
            <p className="section-subtitle">
              Technologies and tools I have learned.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <span className="skill-symbol">✦</span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">MY RECENT WORK</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-subtitle">
              Projects that demonstrate my learning and development.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>

                <div className="project-number">
                  PROJECT 0{index + 1}
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Project ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* GITHUB */}
        <section className="section" id="github">
          <div className="section-heading">
            <p className="eyebrow">MY CODING ACTIVITY</p>
            <h2>GitHub <span>Statistics</span></h2>
            <p className="section-subtitle">
              Live information from my public GitHub profile.
            </p>
          </div>

          <div className="github-profile">
            <div className="github-user">
              <img
                src={profile.photo}
                alt="GitHub avatar"
                className="github-avatar"
              />

              <div>
                <h3>{githubUser?.name || GITHUB_USERNAME}</h3>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  @{GITHUB_USERNAME} ↗
                </a>
              </div>
            </div>

            <div className="github-stats">
              <div className="stat-card">
                <strong>
                  {loading ? "..." : githubUser?.public_repos ?? "—"}
                </strong>
                <span>Public Repositories</span>
              </div>

              <div className="stat-card">
                <strong>
                  {loading ? "..." : githubUser?.followers ?? "—"}
                </strong>
                <span>Followers</span>
              </div>

              <div className="stat-card">
                <strong>
                  {loading ? "..." : githubUser?.following ?? "—"}
                </strong>
                <span>Following</span>
              </div>
            </div>
          </div>

          <div className="contribution-card">
            <h3>Contribution Activity</h3>
            <p>My public GitHub contribution graph.</p>

            <img
              className="contribution-image"
              src={`https://ghchart.rshah.org/40916c/${GITHUB_USERNAME}`}
              alt="GitHub contribution graph"
            />

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub Profile ↗
            </a>
          </div>

          <div className="section-heading repository-heading">
            <h2>Latest <span>Repositories</span></h2>
          </div>

          {loading && <p className="api-message">Loading repositories...</p>}

          {error && <p className="api-message">{error}</p>}

          <div className="repositories-grid">
            {repositories.map((repo) => (
              <article className="repo-card" key={repo.id}>
                <h3>{repo.name}</h3>

                <p>
                  {repo.description || "No description available."}
                </p>

                <div className="repo-meta">
                  <span>{repo.language || "Code"}</span>
                  <span>★ {repo.stargazers_count}</span>
                  <span>⑂ {repo.forks_count}</span>
                </div>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Repository ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact">
          <div className="contact-card">
            <p className="eyebrow">LET'S WORK TOGETHER</p>

            <h2>
              Have a project in <span>mind?</span>
            </h2>

            <p>
              I am open to learning opportunities, collaborations
              and entry-level software development roles.
            </p>

            <a
              className="primary-button"
              href={`mailto:${profile.email}`}
            >
              Say Hello ✉
            </a>

            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">DK<span>.</span></a>
        <p>Designed & built by Deepali Kumari</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
