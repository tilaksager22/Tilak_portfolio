import React from "react";
import styles from "./navbar.module.css";
import Link from "next/link";
import Image from "next/image";



const Navbar = () => {
  return (
    <>
    <div className={styles.navbar}>
      <div className={styles.container}>
        <Image src="/tilak.webp" alt="tilak" height={50} width={50} className={styles.logo} />
        <Link href="/" className={styles.logoText}>Tilak</Link>
      </div>
      <div className={styles.links}>
        <Link href="/" className={styles.g2}>Home</Link>
        <Link href="/contact" className={styles.g2}>Contact</Link>
        <Link href="/skills" className={styles.g2}>Skills</Link>
        <Link href="/Project" className={styles.g2}>Project</Link>
        
        <Link href="/about" className={styles.g2}>About</Link>
      </div>
      </div>
    </>
  );
};

export default Navbar;
