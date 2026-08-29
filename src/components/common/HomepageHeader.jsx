import clsx from "clsx";
import Link from "@docusaurus/Link";

import styles from "./styles.module.css";
import Heading from "@theme/Heading";

export default function HomepageHeader({ title, description }) {
  // const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className='container'>
        <Heading as='h1' className='hero__title'>
          {title}
        </Heading>
        <p className='hero__subtitle'>{description}</p>
      </div>
    </header>
  );
}
