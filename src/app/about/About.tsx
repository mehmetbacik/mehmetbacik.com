"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./styles/About.module.scss";

interface AboutProps {
  id: string;
}

const About: React.FC<AboutProps> = ({ id }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id={id} className={`container mx-auto px-4 ${styles.about}`}>
      <div className={styles.about_content}>
        <div className={styles.about_headline}>
          <h1 className={styles.about_bigtitle}>About</h1>
          <h2 className={styles.about_title}>About</h2>
        </div>
        <div className={styles.about_paragraph}>
          <div className={styles.about_image}>
            <Image src="/img/mb.jpg" alt="Profile" width={500} height={500} />
          </div>
          <div className={styles.about_showmore}>
            <button
              onClick={() => setShowMore(!showMore)}
              className={styles.showmore_button}
            >
              {showMore ? "Show Less" : "Show More"}
            </button>
          </div>
          <div
            className={`${styles.about_description} ${
              showMore ? styles.show_all : styles.show_less
            }`}
          >
            <p>
              My professional experience spans over 8 years across frontend
              development, technical leadership, software project management,
              and e-commerce. Throughout my career, I have contributed to
              digital products and web solutions across e-commerce,
              localization, technology, digital advertising, InsurTech, and
              claims management systems.
            </p>
            <p>
              As a Frontend Team Lead and Senior Developer, I focus on building
              scalable, high-performance, and user-centric web applications. My
              technical expertise includes React, Next.js, Vue, TypeScript, and
              modern frontend architectures, with an emphasis on clean,
              maintainable, accessible, and performance-oriented code. I combine
              hands-on development experience with technical leadership, project
              coordination, and a strong understanding of business objectives.
            </p>
            <p>
              Beyond software development, I bring experience in e-commerce
              consulting and technology training, helping businesses establish,
              improve, and optimize their digital operations. My areas of focus
              include e-commerce, e-export, SEO, digital marketing, UX, web
              performance, and conversion optimization. I value continuous
              learning, collaboration, and delivering meaningful results through
              technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
