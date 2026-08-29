import clsx from "clsx";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import { useColorMode } from "@docusaurus/theme-common";

import styles from "./styles.module.css";

export default function FeatureCard({
  lightSvg,
  darkSvg,
  title,
  description,
  link,
}) {
  const { colorMode } = useColorMode();

  const Svg = colorMode === "dark" ? darkSvg : lightSvg;

  return (
    <div className={clsx("col col--4")}>
      <Link
        to={link}
        className={styles.featureLink}
      >
        <div className="text--center">
          <Svg
            className={styles.featureSvg}
            role="img"
            aria-label={title}
          />
        </div>

        <div className="text--center padding-horiz--md">
          <Heading as="h3">{title}</Heading>

          <p>{description}</p>
        </div>
      </Link>
    </div>
  );
}