import React, { useEffect } from "react";
import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaTools,
} from "react-icons/fa";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiSpring,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiApachemaven,
  SiNextdotjs,
  SiNodedotjs,
} from "react-icons/si";
import { DiJava, DiNodejs } from "react-icons/di";
import styles from "./Home.module.css";
import Hero from "../components/Hero";

// Section Component
const Section = ({ id, title, children }) => (
  <section id={id} className={styles.section}>
    <h2 className={styles.sectionTitle}>{title}</h2>
    {children}
  </section>
);

// Navbar Component
const Navbar = () => (
  <nav className={styles.navbar}>
    <div className={styles.navbarContainer}>
      <a href="#" className={styles.navbarBrand}>Prathamesh</a>
      <div className={styles.navbarLinks}>
        {['about', 'tech-stack', 'experience', 'education', 'projects', 'contact'].map((section) => (
          <a
            key={section}
            href={`#${section}`}
            className={styles.navbarLink}
          >
            {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
          </a>
        ))}
      </div>
    </div>
  </nav>
);

const Home = () => {
  // Sample data
  const projects = [
    { title: "StudyNotion", desc: "StudyNotion is an online learning platform made using the MERN stack (MongoDB, Express.js, React, Node.js).\n", img: "StudyNotion.jpeg", link: "https://github.com/Prathamesh318/StudyNotion" },
{ title: "Eatfleet", desc: "Eatfleet is a full-stack project using React for the frontend and Spring Boot for the backend, designed to simplify food ordering", img: "EatFleet.png", link: "https://github.com/Prathamesh318/EatFleet" },
      { title: "Facefrolics", desc: "The Video Conferencing Meet App allows users to join virtual meetings with high-quality video and audio.", img: "Facefrolics.png", link: "https://facefrolics.vercel.app/" },
  ];

  const experiences = [
      {
        year:"Aug 2025 - Present",title: "Product Engineer",company: "Infosys Finacle (Edgeverve)",
      },
     { year: "Feb 2025 - Jul 2025", title: "Product Engineer Intern", company: "Infosys Finacle (Edgeverve)", desc: "" },
    { year: "Mar 2024 - Jan 2025", title: "Product Development Architect Trainee", company: "Infosys Finacle (Edgeverve)", 
      desc: "" }
    
   
  ];

  const education = [
    { degree: "BE in Computer Engineering", school: "Dr. D Y Patil Institute of Technology, Pimpri", year: "2021 - 2025" ,grade:"9.52 CGPA"},
    { degree: "HSC(State Board)", school: "Karmaveer College of Commerce & Science, Pune", year: "2019 - 2021",grade:"12th - 93.33%" },
    { degree: "SSC(State Board)", school: "Abhinav Education Society, Pune", year: "2011 - 2019",grade:"10th - 93.40%" }
  ];

  const techStack = [
    {
      icon: <FaLaptopCode />,
      title: "Frontend",
      items: [
        { name: "HTML", icon: <SiHtml5 className={styles.iconHtml} /> },
        { name: "CSS", icon: <SiCss3 className={styles.iconCss} /> },
        { name: "React.js", icon: <SiReact className={styles.iconReact} /> },
        { name: "JavaScript", icon: <SiJavascript className={styles.iconJs} /> },
        { name: "TypeScript", icon: <SiTypescript className={styles.iconTs} /> },
      ],
    },
    {
      icon: <FaServer />,
      title: "Backend",
      items: [
        { name: "Java", icon: <DiJava className={styles.iconJava} /> },
        { name: "Spring Boot", icon: <SiSpring className={styles.iconSpring} /> },
        { name: "Node.js", icon: <SiNodedotjs className={styles.iconNode} /> },
        { name: "Express.js", icon: <SiExpress className={styles.iconExpress} /> },
        { name: "Next.js", icon: <SiNextdotjs className={styles.iconNext} /> },
      ],
    },
    {
      icon: <FaDatabase />,
      title: "Databases",
      items: [
        { name: "MySQL", icon: <SiMysql className={styles.iconMysql} /> },
        { name: "PostgreSQL", icon: <SiPostgresql className={styles.iconPostgres} /> },
        { name: "MongoDB", icon: <SiMongodb className={styles.iconMongodb} /> },
      ],
    },
    {
      icon: <FaTools />,
      title: "Tools & DevOps",
      items: [
        { name: "Git", icon: <SiGit className={styles.iconGit} /> },
        { name: "GitHub", icon: <SiGithub className={styles.iconGithub} /> },
        { name: "Docker", icon: <SiDocker className={styles.iconDocker} /> },
        { name: "Postman", icon: <SiPostman className={styles.iconPostman} /> },
        { name: "Maven", icon: <SiApachemaven className={styles.iconMaven} /> },
      ],
    },
  ];

  // Scroll animation logic
  useEffect(() => {
    const elements = document.querySelectorAll(`.${styles.animateOnScroll}`);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className={styles.container}>

      {/* Hero Section */}
    <Hero/>  
      {/* About Me Section */}
      <Section id="about" title="About Me">
        <div className={`${styles.aboutContainer} ${styles.card} ${styles.animateOnScroll}`}>
          <div className={styles.aboutImageWrapper}>
            <img
              src="/images/profile.jpg"
              alt="Prathamesh"
              className={styles.aboutImage}
            />
          </div>
          <div className={styles.aboutText}>
            <p>
            Hi, I’m Prathamesh. As a Software developer, I live for the 'aha!' moment

Whether I’m architecting sturdy backend logic, wrestling with a stubborn bug, or finally hitting 'deploy' to see a project go live, I’m happiest when I’m turning ideas into reality.  I spend my days coding, my nights exploring emerging tech, and my free time reading tech documentations. Always curious, usually caffeinated.
            </p>
          </div>
        </div>
      </Section>

      {/* Tech Stack Section */}
      <Section id="tech-stack" title="Tech Stack">
        <div className={styles.techStackContainer}>
          <div className={styles.techStackGrid}>
            {techStack.map((section, index) => (
              <div
                key={index}
                className={`${styles.techStackCard} ${styles.card} ${styles.animateOnScroll}`}
              >
                <h3 className={styles.techStackTitle}>
                  {section.icon} {section.title}
                </h3>
                <div className={styles.techStackItems}>
                  {section.items.map((item, idx) => (
                    <div key={idx} className={`${styles.techStackItem} ${styles.techIcon}`}>
                      <div className={styles.techStackIcon}>{item.icon}</div>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" title="Experience">
        <div className={styles.experienceContainer}>
          <div className={styles.timelineLine}></div>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`${styles.experienceItem} ${styles.animateOnScroll}`}
            >
              <div className={styles.timelineDot}></div>
              <div
                className={`${styles.experienceContent} ${
                  index % 2 === 0 ? styles.left : styles.right
                }`}
              >
                <div className={`${styles.experienceCard} ${styles.card}`}>
                  <h4 className={styles.experienceTitle}>{exp.title}</h4>
                  <p className={styles.experienceCompany}>{exp.company}</p>
                  <p className={styles.experienceDesc}>{exp.desc}</p>
                  <div className={styles.experienceYear}>{exp.year}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Education Section */}
      <Section id="education" title="Education">
        <div className={styles.educationContainer}>
          {education.map((edu, index) => (
            <div
              key={index}
              className={`${styles.educationCard} ${styles.card} ${styles.animateOnScroll}`}
            >
              <div className={styles.educationHeader}>
                <h3 className={styles.educationDegree}>{edu.degree}</h3>
                <span className={styles.educationYear}>{edu.year}</span>
                <span className={styles.educationYear}>{edu.grade}</span>
              </div>
              <p className={styles.educationSchool}>{edu.school}</p>
              <div className={styles.educationDivider}></div>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" title="Projects">
        <div className={styles.projectsContainer}>
          {projects.map((project, index) => (
            <div
              key={index}
              className={`${styles.projectCard} ${styles.card} ${styles.animateOnScroll}`}
            >
              <img
                src={project.img}
                alt={project.title}
                className={styles.projectImage}
              />
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.desc}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" title="Contact Me">
        <div className={`${styles.contactContainer} ${styles.animateOnScroll}`}>
          <p className={styles.contactText}>
            Interested in collaborating or have a question? Let's connect!
          </p>
          <div className={styles.contactButtons}>
            <a
              href="mailto:prathamv31.08@gmail.com"
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/prathamesh-veer-ab25b2229/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnSecondary}`}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;