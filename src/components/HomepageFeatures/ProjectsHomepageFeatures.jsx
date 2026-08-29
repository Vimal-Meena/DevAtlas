
import ProjectFeatureCard from "../common/ProjectFeatureCard";
import styles from "../common/styles.module.css";

export default function ProjectsHomepageFeatures({ FeatureList }) {
  return (
    <section className={styles.features}>
      <div className='container'>
        <div className='row'>
          {FeatureList.map((props, idx) => (
            <ProjectFeatureCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
