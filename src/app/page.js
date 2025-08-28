import Image from "next/image";
import styles from "./page.module.css";
import ImageWithBorder from "@/Components/ImageWithBorder/ImageWithBorder";

export default function Home() {
  return (
    <div className={styles.content}>
      <div className={styles.leftsde}>
        <div className={styles.fort}>
          <div className={styles.subtitle}>Hi, i am </div>
          <div className={styles.title}>Tilak Sagarvanshi</div>
          <div className={styles.desc}>Front-end Developer/UI Designer</div>
        </div>
        <div className={styles.social}>
          <a
            href="https://github.com/tilAKSAGER22"
            target="_blank"
            className={styles.iconn}
          >
            <Image src="/github.png" width={30} height={30} alt="Github" />
          </a>
          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            className={styles.iconn}>
            <Image src="/linkdin.png" width={30} height={30} alt="linkdin" />
          </a>
          <a
            href="https://www.instagram.com/"target="_blank"className={styles.iconn }>
            <Image
            src="/instagram.png"width={30}height={30}alt="Instagram"
            />
          </a>
        </div>
      </div>
      <div >
        
        
        <ImageWithBorder/>

        
      </div>
    </div>
  );
}
