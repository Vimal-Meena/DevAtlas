import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";
import Link from "@docusaurus/Link";

export default function ProjectFeatureCard({ image, title, description, link }) {
  return (
    <div className={clsx("col col--4")}>
      <Link
        to={link}
        style={{
          textDecoration: "none",
          color: "inherit",
          display: "block",
        }}
      >
        <div className='text--center'>
          <img src={image} className={styles.featureImg} role='img' />
        </div>
        <div className='text--center padding-horiz--md'>
          <Heading as='h3'>{title}</Heading>
          <p>{description}</p>
        </div>
      </Link>
    </div>
  );
}
