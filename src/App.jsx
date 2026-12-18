// import { useEffect, useState } from "react";

// const GITHUB_USERNAME = "DeepalixKumari";

// const profile = {
//   name: "Deepali Kumari",
//   role: "Aspiring Software Developer",
//   education: "B.Tech - Electronics & Telecommunication",
//   college: "BVCOEP, Pune",
//   email: "deepu32579@gmail.com",
//   github: "https://github.com/DeepalixKumari",
//   linkedin: "https://linkedin.com/in/deepali-kumari-3201b9294",
//   photo: "/job-pic.jpeg",
// };

// const skills = [
//   "C", "C++", "Python", "Java",
//   "JavaScript", "HTML", "CSS", "React",
//   "SQL", "Node.js", "Express.js", "MongoDB",
//   "Git", "GitHub"
// ];

// const projects = [
//   {
//     name: "SkillProof AI",
//     category: "AI Career Platform",
//     description:
//       "An AI-powered career intelligence and skill verification platform that helps candidates understand their skills and improve career readiness.",
//     tech: ["React", "Node.js", "Express", "MongoDB"],
//     link: "https://github.com/DeepalixKumari/SkillProof-AI-Project",
//   },
//   {
//     name: "E-commerce Website",
//     category: "Web Development",
//     description:
//       "An e-commerce website project focused on product presentation and a simple shopping experience.",
//     tech: ["HTML", "CSS", "JavaScript"],
//     link: "https://github.com/DeepalixKumari",
//   },
//   {
//     name: "Medicine Reminder",
//     category: "Web Application",
//     description:
//       "A medicine reminder project designed to help users remember their medicine schedules.",
//     tech: ["HTML", "CSS", "JavaScript"],
//     link: "https://github.com/DeepalixKumari",
//   },
//   {
//     name: "Calculator",
//     category: "Frontend Project",
//     description:
//       "A calculator application for performing basic mathematical operations with a simple interface.",
//     tech: ["HTML", "CSS", "JavaScript"],
//     link: "https://github.com/DeepalixKumari",
//   },
// ];

// function App() {
//   const [githubUser, setGithubUser] = useState(null);
//   const [repositories, setRepositories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function loadGithub() {
//       try {
//         const [userResponse, repoResponse] = await Promise.all([
//           fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
//           fetch(
//             `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
//           ),
//         ]);

//         if (!userResponse.ok || !repoResponse.ok) {
//           throw new Error("GitHub API could not load data.");
//         }

//         const userData = await userResponse.json();
//         const repoData = await repoResponse.json();

//         setGithubUser(userData);
//         setRepositories(repoData);
//       } catch (err) {
//         console.error(err);
//         setError("GitHub information is temporarily unavailable.");
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadGithub();
//   }, []);

//   const handleImageFallback = (e) => {
//     e.currentTarget.onerror = null;
//     e.currentTarget.src = `https://github.com/${GITHUB_USERNAME}.png`;
//   };

//   return (
//     <div className="portfolio">

//       {/* NAVBAR */}
//       <header className="navbar">
//         <a href="#home" className="logo">DK<span>.</span></a>

//         <nav>
//           <a href="#home">Home</a>
//           <a href="#about">About</a>
//           <a href="#skills">Skills</a>
//           <a href="#projects">Projects</a>
//           <a href="#github">GitHub</a>
//           <a href="#contact">Contact</a>
//         </nav>

//         <a
//           href={profile.linkedin}
//           target="_blank"
//           rel="noreferrer"
//           className="nav-button"
//         >
//           Let's Connect ↗
//         </a>
//       </header>

//       <main>

//         {/* HERO */}
//         <section className="hero section" id="home">
//           <div className="hero-content">

//             <div className="availability">
//               <span className="green-dot"></span>
//               Open to opportunities
//             </div>

//             <p className="hello">Hello, I'm</p>

//             <h1>
//               Deepali <span>Kumari</span>
//             </h1>

//             <h2>{profile.role}</h2>

//             <p className="hero-description">
//               I am a B.Tech graduate passionate about software
//               development, programming and emerging technologies.
//               I enjoy learning new skills and building practical projects.
//             </p>

//             <div className="hero-buttons">
//               <a href="#projects" className="primary-button">
//                 Explore My Work ↗
//               </a>

//               <a
//                 href="/Deepali-Kumari-Resume.pdf"
//                 download
//                 className="secondary-button"
//               >
//                 Download Resume ↓
//               </a>
//             </div>

//             <div className="social-links">
//               <a href={profile.github} target="_blank" rel="noreferrer">
//                 GitHub ↗
//               </a>

//               <a href={profile.linkedin} target="_blank" rel="noreferrer">
//                 LinkedIn ↗
//               </a>

//               <a href={`mailto:${profile.email}`}>
//                 Email ↗
//               </a>
//             </div>
//           </div>

//           <div className="hero-image-wrapper">
//             <div className="image-glow"></div>

//             <img
//               src={profile.photo}
//               alt={profile.name}
//               className="profile-image"
//               onError={handleImageFallback}
//             />

//             <div className="image-caption">
//               ✦ Building my future with technology
//             </div>
//           </div>
//         </section>

//         {/* ABOUT */}
//         <section className="section" id="about">
//           <div className="section-heading">
//             <p className="eyebrow">GET TO KNOW ME</p>
//             <h2>About <span>Me</span></h2>
//           </div>

//           <div className="about-card">
//             <div>
//               <h3>My Journey</h3>

//               <p>
//                 I have completed my B.Tech in Electronics and
//                 Telecommunication from Bharati Vidyapeeth College
//                 of Engineering, Pune.
//               </p>

//               <p>
//                 I have learned programming languages including
//                 C, C++, Python, Java and JavaScript. I am also
//                 exploring modern web development technologies.
//               </p>

//               <p>
//                 My projects include SkillProof AI, E-commerce,
//                 Medicine Reminder and Calculator. I am a quick
//                 learner and enjoy solving problems.
//               </p>
//             </div>

//             <div className="education-box">
//               <span className="info-label">EDUCATION</span>
//               <h3>{profile.education}</h3>
//               <p>{profile.college}</p>
//               <span className="education-icon">🎓</span>
//             </div>
//           </div>
//         </section>

//         {/* SKILLS */}
//         <section className="section" id="skills">
//           <div className="section-heading">
//             <p className="eyebrow">WHAT I KNOW</p>
//             <h2>Technical <span>Skills</span></h2>
//             <p className="section-subtitle">
//               Technologies and tools I have learned.
//             </p>
//           </div>

//           <div className="skills-grid">
//             {skills.map((skill) => (
//               <div className="skill-card" key={skill}>
//                 <span className="skill-symbol">✦</span>
//                 {skill}
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* PROJECTS */}
//         <section className="section" id="projects">
//           <div className="section-heading">
//             <p className="eyebrow">MY RECENT WORK</p>
//             <h2>Featured <span>Projects</span></h2>
//             <p className="section-subtitle">
//               Projects that demonstrate my learning and development.
//             </p>
//           </div>

//           <div className="projects-grid">
//             {projects.map((project, index) => (
//               <article className="project-card" key={project.name}>

//                 <div className="project-number">
//                   PROJECT 0{index + 1}
//                 </div>

//                 <span className="project-category">
//                   {project.category}
//                 </span>

//                 <h3>{project.name}</h3>
//                 <p>{project.description}</p>

//                 <div className="tech-list">
//                   {project.tech.map((tech) => (
//                     <span key={tech}>{tech}</span>
//                   ))}
//                 </div>

//                 <a
//                   href={project.link}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="project-link"
//                 >
//                   View Project ↗
//                 </a>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* GITHUB */}
//         <section className="section" id="github">
//           <div className="section-heading">
//             <p className="eyebrow">MY CODING ACTIVITY</p>
//             <h2>GitHub <span>Statistics</span></h2>
//             <p className="section-subtitle">
//               Live information from my public GitHub profile.
//             </p>
//           </div>

//           <div className="github-profile">
//             <div className="github-user">
//               <img
//                 src={profile.photo}
//                 alt="GitHub avatar"
//                 className="github-avatar"
//                 onError={handleImageFallback}
//               />

//               <div>
//                 <h3>{githubUser?.name || GITHUB_USERNAME}</h3>
//                 <a
//                   href={profile.github}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   @{GITHUB_USERNAME} ↗
//                 </a>
//               </div>
//             </div>

//             <div className="github-stats">
//               <div className="stat-card">
//                 <strong>
//                   {loading ? "..." : githubUser?.public_repos ?? "—"}
//                 </strong>
//                 <span>Public Repositories</span>
//               </div>

//               <div className="stat-card">
//                 <strong>
//                   {loading ? "..." : githubUser?.followers ?? "—"}
//                 </strong>
//                 <span>Followers</span>
//               </div>

//               <div className="stat-card">
//                 <strong>
//                   {loading ? "..." : githubUser?.following ?? "—"}
//                 </strong>
//                 <span>Following</span>
//               </div>
//             </div>
//           </div>

//           <div className="contribution-card">
//             <h3>Contribution Activity</h3>
//             <p>My public GitHub contribution graph.</p>

//             <img
//               className="contribution-image"
//               src={`https://ghchart.rshah.org/40916c/${GITHUB_USERNAME}`}
//               alt="GitHub contribution graph"
//             />

//             <a
//               href={profile.github}
//               target="_blank"
//               rel="noreferrer"
//             >
//               Visit GitHub Profile ↗
//             </a>
//           </div>

//           <div className="section-heading repository-heading">
//             <h2>Latest <span>Repositories</span></h2>
//           </div>

//           {loading && <p className="api-message">Loading repositories...</p>}

//           {error && <p className="api-message">{error}</p>}

//           <div className="repositories-grid">
//             {repositories.map((repo) => (
//               <article className="repo-card" key={repo.id}>
//                 <h3>{repo.name}</h3>

//                 <p>
//                   {repo.description || "No description available."}
//                 </p>

//                 <div className="repo-meta">
//                   <span>{repo.language || "Code"}</span>
//                   <span>★ {repo.stargazers_count}</span>
//                   <span>⑂ {repo.forks_count}</span>
//                 </div>

//                 <a
//                   href={repo.html_url}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   View Repository ↗
//                 </a>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* CONTACT */}
//         <section className="section" id="contact">
//           <div className="contact-card">
//             <p className="eyebrow">LET'S WORK TOGETHER</p>

//             <h2>
//               Have a project in <span>mind?</span>
//             </h2>

//             <p>
//               I am open to learning opportunities, collaborations
//               and entry-level software development roles.
//             </p>

//             <a
//               className="primary-button"
//               href={`mailto:${profile.email}`}
//             >
//               Say Hello ✉
//             </a>

//             <div className="contact-links">
//               <a href={profile.github} target="_blank" rel="noreferrer">
//                 GitHub ↗
//               </a>

//               <a href={profile.linkedin} target="_blank" rel="noreferrer">
//                 LinkedIn ↗
//               </a>
//             </div>
//           </div>
//         </section>

//       </main>

//       {/* FOOTER */}
//       <footer className="footer">
//         <a href="#home" className="logo">DK<span>.</span></a>
//         <p>Designed & built by Deepali Kumari</p>
//         <p>© {new Date().getFullYear()} All rights reserved.</p>
//       </footer>

//     </div>
//   );
// }

// export default App;





import { useEffect, useState } from "react";

const GITHUB_USERNAME = "DeepalixKumari";

const profile = {
  name: "Deepali Kumari",
  role: "Aspiring Software Developer",
  photo: "/deepali-profile.webp",
  email: "deepu32570@gmail.com",
  github: "https://github.com/DeepalixKumari",
  linkedin: "https://linkedin.com/in/deepali-kumari-3201b9294",
  degree: "B.Tech - Electronics & Telecommunication",
  college: "Bharati Vidyapeeth University College of Engineering, Pune",
};

const skills = [
  "C", "C++", "Python", "Java",
  "JavaScript", "HTML", "CSS", "React",
  "SQL", "Node.js", "Express.js", "MongoDB",
  "Git", "GitHub",
];

const projects = [
  {
    title: "SkillProof AI",
    category: "Career Development Platform",
    description:
      "An AI-powered career platform for resume analysis, job matching and personalized career roadmaps.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/DeepalixKumari/SkillProof-AI-Project",
  },
  {
    title: "E-commerce Website",
    category: "Web Development",
    description:
      "A self-learning project focused on creating a responsive online shopping interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: profile.github,
  },
  {
    title: "Medicine Reminder",
    category: "Application Development",
    description:
      "An application project concept for organizing medicine schedules and reminders.",
    tech: ["Python"],
    link: profile.github,
  },
  {
    title: "Calculator",
    category: "Frontend Development",
    description:
      "A calculator project developed to practice programming logic and interactive interfaces.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: profile.github,
  },
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function App() {
  const [githubData, setGithubData] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    async function getGithubData() {
      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error("GitHub API unavailable");
        }

        const user = await userResponse.json();
        const repos = await repoResponse.json();

        setGithubData(user);
        setRepositories(repos);
      } catch (error) {
        console.error(error);
      } finally {
        setGithubLoading(false);
      }
    }

    getGithubData();
  }, []);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          Deepali<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "GitHub", "Contact"].map(
            (item) => (
              <a
                href={`#${item.toLowerCase()}`}
                key={item}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Open to opportunities
            </div>

            <p className="hero-intro">HELLO, I'M</p>

            <h1>
              Deepali <span>Kumari.</span>
            </h1>

            <h2>{profile.role}</h2>

            <p className="hero-description">
              I build responsive web applications and enjoy solving
              real-world problems through technology. I am passionate about
              learning new technologies and creating useful digital products.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>
              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image-area">
            <div className="image-glow"></div>

            <div className="image-frame">
              {!photoError ? (
                <img
                  src="/deepali-profile.webp"
                  alt="Deepali Kumari"
                  className="profile-photo"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <div className="photo-fallback">
                  <span>DK</span>
                  <small>Add your photo to public folder</small>
                </div>
              )}
            </div>

            <div className="floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>9.28 CGPA</strong>
                <small>B.Tech Graduate</small>
              </div>
            </div>

            <div className="image-caption">BUILD. LEARN. GROW.</div>
          </div>
        </section>

        <section className="about section-container" id="about">
          <SectionTitle
            eyebrow="GET TO KNOW ME"
            title="About Me"
            description="A little introduction about my education and interests."
          />

          <div className="about-card">
            <div className="about-mark">D.</div>

            <div className="about-content">
              <h3>Turning ideas into digital experiences.</h3>

              <p>
                I am a B.Tech graduate in Electronics and Telecommunication
                from Bharati Vidyapeeth University College of Engineering,
                Pune. I am interested in software development and enjoy
                learning new technologies, building projects and improving
                my problem-solving skills.
              </p>

              <p>
                I am currently strengthening my knowledge of frontend and
                backend development while exploring Artificial Intelligence
                and Machine Learning.
              </p>

              <div className="education-details">
                <div>
                  <span>EDUCATION</span>
                  <strong>{profile.degree}</strong>
                </div>
                <div>
                  <span>COLLEGE</span>
                  <strong>{profile.college}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-container" id="skills">
          <SectionTitle
            eyebrow="MY TOOLKIT"
            title="Skills & Technologies"
            description="Technologies I have learned and use while building projects."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{skill}</strong>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section-container" id="projects">
          <SectionTitle
            eyebrow="SELECTED WORK"
            title="My Projects"
            description="Projects I have worked on while learning and developing my skills."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span>PROJECT 0{index + 1}</span>
                  <span className="project-symbol">↗</span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="github-section section-container" id="github">
          <SectionTitle
            eyebrow="MY CODING JOURNEY"
            title="GitHub Activity"
            description="Explore my public GitHub profile and recent repositories."
          />

          <div className="github-stats">
            <div className="github-profile-card">
              <img
                className="github-avatar"
                src={
                  githubData?.avatar_url ||
                  "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                }
                alt="GitHub avatar"
              />
              <h3>{githubData?.name || profile.name}</h3>
              <p>@{GITHUB_USERNAME}</p>
              <a href={profile.github} target="_blank" rel="noreferrer">
                Visit GitHub Profile ↗
              </a>
            </div>

            <div className="stat-card">
              <span>PUBLIC REPOSITORIES</span>
              <strong>
                {githubLoading ? "..." : githubData?.public_repos ?? "—"}
              </strong>
            </div>

            <div className="stat-card">
              <span>FOLLOWERS</span>
              <strong>
                {githubLoading ? "..." : githubData?.followers ?? "—"}
              </strong>
            </div>

            <div className="stat-card">
              <span>FOLLOWING</span>
              <strong>
                {githubLoading ? "..." : githubData?.following ?? "—"}
              </strong>
            </div>
          </div>

          <h3 className="repo-heading">Recent Repositories</h3>

          {githubLoading ? (
            <p className="loading-text">Loading repositories...</p>
          ) : repositories.length ? (
            <div className="repositories-grid">
              {repositories.map((repo) => (
                <a
                  className="repo-card"
                  href={repo.html_url}
                  key={repo.id}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>PUBLIC REPOSITORY</span>
                  <h4>{repo.name}</h4>
                  <p>{repo.description || "No description added yet."}</p>
                  <small>
                    {repo.language || "Code"} · ★ {repo.stargazers_count}
                  </small>
                </a>
              ))}
            </div>
          ) : (
            <p className="loading-text">
              GitHub data unavailable. Please visit my GitHub profile.
            </p>
          )}

          <div className="contribution-area">
            <h3>Contribution Activity</h3>
            <img
              className="contribution-chart"
              src={`https://ghchart.rshah.org/8b5cf6/${GITHUB_USERNAME}`}
              alt="GitHub contribution chart"
            />
          </div>
        </section>

        <section className="contact section-container" id="contact">
          <SectionTitle
            eyebrow="GET IN TOUCH"
            title="Let's Connect"
            description="Have an opportunity or project in mind? Feel free to contact me."
          />

          <div className="contact-card">
            <div>
              <span className="contact-label">LET'S WORK TOGETHER</span>
              <h3>Have a project or opportunity?</h3>
              <p>
                I am open to learning opportunities, collaborations and
                entry-level software development roles.
              </p>
            </div>

            <a className="primary-button" href={`mailto:${profile.email}`}>
              Email Me ↗
            </a>
          </div>

          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">
          Deepali<span>.</span>
        </a>
        <p>Designed & built by Deepali Kumari © {new Date().getFullYear()}</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;




