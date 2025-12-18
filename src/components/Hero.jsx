import React, { useRef, useEffect } from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  const heroContentRef = useRef(null);
  const heroBackgroundRef = useRef(null);

  // Debugging: Confirm component rendering
  useEffect(() => {
    console.log("Hero component rendered");
  }, []);

  // 3D Tilt Effect and Parallax Background (disabled on mobile)
  useEffect(() => {
    const isMobile = window.innerWidth < 640;
    if (isMobile) return;

    const handleMouseMove = (e) => {
      const element = heroContentRef.current;
      const bgElement = heroBackgroundRef.current;
      if (!element || !bgElement) return;

      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      // Tilt effect for content
      const rotateX = (mouseY / rect.height) * -6;
      const rotateY = (mouseX / rect.width) * 6;
      element.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;

      // Parallax effect for background
      const parallaxX = (mouseX / rect.width) * -10;
      const parallaxY = (mouseY / rect.height) * -10;
      bgElement.style.transform = `translateX(${parallaxX}px) translateY(${parallaxY}px)`;
    };

    const handleMouseLeave = () => {
      if (heroContentRef.current) {
        heroContentRef.current.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)`;
      }
      if (heroBackgroundRef.current) {
        heroBackgroundRef.current.style.transform = `translateX(0) translateY(0)`;
      }
    };

    const element = heroContentRef.current;
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Scroll animation for entrance
  useEffect(() => {
    const element = heroContentRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          element.classList.add(styles.visible);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.unobserve(element);
  }, []);

  // Generate star and comet particles
  const particleCount = window.innerWidth < 640 ? 50 : 100;
  const particles = Array.from({ length: particleCount }, (_, i) => (
    <span
      key={i}
      className={`${styles.particle} ${i % 5 === 0 ? styles.comet : styles.star}`}
    ></span>
  ));

  return (
    <section className={styles.hero}>
      <div ref={heroBackgroundRef} className={styles.heroBackground}>
        <div className={styles.galaxySpiral}></div>
        <div className={styles.nebula1}></div>
        <div className={styles.nebula2}></div>
        <div className={styles.particles}>{particles}</div>
      </div>
      <div ref={heroContentRef} className={`${styles.heroContent} ${styles.animateOnScroll}`}>
        <h1 className={styles.heroTitle}>Prathamesh Veer</h1>
        <p className={styles.heroSubtitle}>Software Engineer</p>
        <a href="#contact" className={`${styles.btn} ${styles.btnPrimary}`}>
          Get in Touch
        </a>
      </div>
    </section>
  );
};

export default Hero;