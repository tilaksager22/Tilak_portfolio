"use client";
import React from "react";
import styles from "./page.module.css";

const projects = [
  {
    title: "Portfolio Website",
    desc: "A personal portfolio built with Next.js, showcasing skills and projects.",
    link: "https://your-portfolio-link.com",
  },
  {
    title: "E-Commerce App",
    desc: "Full-stack e-commerce app with authentication, cart, and payment integration.",
    link: "https://your-ecommerce-link.com",
  },
  {
    title: "Chat Application",
    desc: "Real-time chat app using WebSockets with a modern UI.",
    link: "https://your-chatapp-link.com",
  },
];

const Project = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>My Projects</h1>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div key={index} className={styles.card}>
            <h2>{project.title}</h2>
            <p>{project.desc}</p>
            <a href={project.link} target="_blank" className={styles.link}>
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
