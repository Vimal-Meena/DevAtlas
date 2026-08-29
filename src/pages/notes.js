import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageHeader from "../components/common/HomepageHeader";
import NotesHomepageFeatures from "../components/HomepageFeatures/NotesHomepageFeatures";

const FeatureList = [
  {
    title: "Java",
    lightSvg: require("@site/src/assets/notes-image-light/java-light.svg").default,
    darkSvg: require("@site/src/assets/notes-image-dark/java-dark.svg").default,
    description:
      "Java is a high-level, object-oriented programming language designed to build secure, platform-independent, and scalable applications.",
    link: "/notes/java/introduction",
  },
  {
    title: "Spring",
    lightSvg: require("@site/src/assets/notes-image-light/spring-light.svg").default,
    darkSvg: require("@site/src/assets/notes-image-dark/spring-dark.svg").default,
    description:
      "Spring is a powerful Java framework that simplifies enterprise application development through dependency injection, modular design, and comprehensive tooling.",
    link: "/notes/spring/introduction",
  },
  {
    title: "JavaScript",
    lightSvg: require("@site/src/assets/notes-image-light/javascript-light.svg").default,
    darkSvg: require("@site/src/assets/notes-image-dark/javascript-dark.svg").default,
    description:
      "JavaScript is the programming language of the web, enabling dynamic, interactive, and responsive user experiences across browsers and servers.",
    link: "/notes/javascript/introduction",
  },
  {
    title: "React",
    lightSvg: require("@site/src/assets/notes-image-light/react-light.svg").default,
    darkSvg: require("@site/src/assets/notes-image-dark/react-dark.svg").default,
    description:
      "React is a JavaScript library for building fast, reusable, and component-based user interfaces for modern web applications.",
    link: "/notes/react/introduction",
  },
  {
    title: "Next.js",
    lightSvg: require("@site/src/assets/notes-image-light/nextjs-light.svg").default,
    darkSvg: require("@site/src/assets/notes-image-dark/nextjs-dark.svg").default,
    description:
      "Next.js is a React framework that provides routing, server-side rendering, static site generation, and full-stack capabilities for production-ready applications.",
    link: "/notes/nextjs/introduction",
  },
  {
    title: "Python",
    lightSvg: require("@site/src/assets/notes-image-light/python-light.svg").default,
    darkSvg: require("@site/src/assets/notes-image-dark/python-dark.svg").default,
    description:
      "Python is a high-level, interpreted programming language known for its simple syntax, versatility, and extensive ecosystem for web development, automation, data science, machine learning, and artificial intelligence.",
    link: "/notes/python/introduction",
  },
];

export default function NotesHome() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="Notes"
      description="DevAtlas Notes - A Complete Guide to Java, Spring, JavaScript, React, Next.js, and Python"
    >
      <HomepageHeader
        title={siteConfig.title}
        description="DevAtlas Notes - A Complete Guide to Java, Spring, JavaScript, React, Next.js, and Python"
      />

      <main>
        <NotesHomepageFeatures FeatureList={FeatureList} />
      </main>
    </Layout>
  );
}