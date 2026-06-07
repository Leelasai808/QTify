import React from "react";
import styles from "./Hero.module.css";
import heroImg from "../../assets/hero.png";

function Hero() {
  return (
    <div className={styles.hero}>
      <img
        className={styles.heroImage}
        src={heroImg}
        alt="headphones"
      />
    </div>
  );
}

export default Hero;
