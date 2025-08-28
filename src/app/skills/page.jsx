import styles from './page.module.css';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaCode,
} from "react-icons/fa";
import {
  SiMongodb, SiExpress, SiGithub, SiPostman, SiNextdotjs,
} from "react-icons/si";

function Skills() {
  const skills = [
    { icon: <FaHtml5 />, label: "HTML5", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { icon: <FaCss3Alt />, label: "CSS3", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { icon: <FaJs />, label: "JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { icon: <FaReact />, label: "React", link: "https://reactjs.org/" },
    { icon: <FaNodeJs />, label: "Node.js", link: "https://nodejs.org/" },
    { icon: <FaCode />, label: "VS Code", link: "https://code.visualstudio.com/" },
    { icon: <SiNextdotjs />, label: "Next.js", link: "https://nextjs.org/" },
    { icon: <SiExpress />, label: "Express.js", link: "https://expressjs.com/" },
    { icon: <SiMongodb />, label: "MongoDB", link: "https://www.mongodb.com/" },
    { icon: <FaGitAlt />, label: "Git", link: "https://git-scm.com/" },
    { icon: <SiGithub />, label: "GitHub", link: "https://github.com/" },
    { icon: <SiPostman />, label: "Postman", link: "https://www.postman.com/" },
  ];

  return (
    <section className={styles.skillsSection} id="skills">
      <h2>Tech Stack</h2>
      <div className={styles.skillsGrid}>
        {skills.map((skill, index) => (
          <a
            href={skill.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.skillLink}
            key={index}
            aria-label={skill.label}
          >
            <div className={styles.skillCard}>
              {skill.icon}
              <span>{skill.label}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Skills;