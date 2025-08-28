import styles from './page.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>About Me</h1>

      <section className={styles.section}>
        <h2>My Journey</h2>
        <p>
          From learning the basics of HTML & CSS to diving into modern frameworks
          like Next.js, React, and Three.js, I’ve constantly evolved my skills.
          Each project I’ve worked on has been a stepping stone to becoming a
          better problem solver and creator.
        </p>
      </section>

      
      <section className={styles.section}>
        <h2>Projects & GitHub</h2>
        <p>
          I believe in learning by building. Over time, I’ve worked on various
          projects ranging from personal portfolios to interactive web apps.
          You can check out my code and open-source contributions on my GitHub:
        </p>
        <a
          href="https://github.com/tilAKSAGER22"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Visit My GitHub
        </a>
      </section>

      <section className={styles.section}>
        <h2>Hobbies & Interests</h2>
        <p>
          Beyond coding, I enjoy exploring creative design, reading about
          technology trends, and experimenting with new tools. I also love
          music, photography, and traveling — all of which inspire me in my
          work.
        </p>
      </section>

      
      <section className={styles.section}>
        <h2>My Goals</h2>
        <p>
          My goal is to become a full-stack developer capable of building
          high-performance applications that solve real-world problems. I want
          to collaborate with innovative teams and contribute to projects that
          make a difference.
        </p>
      </section>

    
      <section className={styles.section}>
        <h2>Why Work With Me</h2>
        <p>
          I bring passion, creativity, and dedication to every project. I’m
          always eager to learn, adapt, and deliver quality work. If you’re
          looking for someone who combines technical skills with a growth
          mindset, I’d love to collaborate with you.
        </p>
      </section>
    </div>
  );
}
