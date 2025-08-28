"use client";
import styles from "./ImageWithBorder.module.css";
import Image from "next/image";

export default function ImageWithBorder() {
  return (
    <div className={styles.container}>
      <div className={styles.border}></div>
      <Image
        src="/hero.jpg" 
        alt="Profile"
        width={500}
        height={500}
        className={styles.img}
      />
    </div>
  );
}
