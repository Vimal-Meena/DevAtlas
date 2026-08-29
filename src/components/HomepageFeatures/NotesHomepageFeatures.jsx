import FeatureCard from "../common/FeatureCard";
import styles from "../common/styles.module.css";

export default function NotesHomepageFeatures({ FeatureList }) {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}
        </div>
      </div>
    </section>
  );
}