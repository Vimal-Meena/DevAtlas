import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

import ProjectsHomepageFeatures from "../components/HomepageFeatures/ProjectsHomepageFeatures";
import HomepageHeader from "../components/common/HomepageHeader";

const FeatureList = [
  {
    title: "Project 1",
    image: require("@site/src/assets/project1.jpeg").default,
    description:
      "Project 1 is a comprehensive guide to building modern web applications using cutting-edge technologies and best practices.",
    link: "/projects/project-one/setup",
  },
];

export default function ProjectsHome() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title='Projects'
      description='Explore real-world full-stack projects, source code, architecture, implementation guides, and best practices built with modern technologies.'
    >
      <HomepageHeader
        title={siteConfig.title}
        description={
          "DevAtlas Projects - A Complete Guide to Modern Web Application Development"
        }
      />
      <main>
        <ProjectsHomepageFeatures FeatureList={FeatureList} />
      </main>
    </Layout>
  );
}
