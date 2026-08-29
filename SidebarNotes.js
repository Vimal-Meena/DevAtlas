module.exports = {
  javascriptSidebar: [
    {
      type: "category",
      label: "JavaScript",
      collapsible: false,
      className: "sidebar-javascript-icon",
      items: [
        {
          type: "category",
          label: "Introduction",
          collapsed: true,
          items: ["javascript/introduction/introduction"],
        },
      ],
    },
  ],

  javaSidebar: [
    {
      type: "category",
      label: "Java (JDK 25)",
      collapsible: false,
      className: "sidebar-java-icon",
      items: [
        {
          type: "category",
          label: "Introduction",
          collapsed: true,
          items: [
            "java/introduction/history-of-java",
            "java/introduction/introduction",
            "java/introduction/how-to-execute-java-program",
          ],
        },
        {
          type: "category",
          label: "Basics",
          collapsed: true,
          items: [
            "java/basics/keywords-in-java",
            "java/basics/data-types",
            "java/basics/variables-in-java",
            "java/basics/comments-in-java",
            "java/basics/operators-in-java",
            "java/basics/statements-in-java",
          ],
        },
        {
          type: "category",
          label: "OOPS",
          collapsed: true,
          items: ["java/oops/oops", "java/oops/encapsulation"],
        },
        {
          type: "category",
          label: "Reference Data Type",
          collapsed: true,
          items: ["java/referenced-data-type/string"],
        },
      ],
    },
  ],

  springSidebar: [
    {
      type: "category",
      label: "Spring EcoSystem",
      collapsible: false,
      className: "sidebar-spring-icon",
      items: [
        {
          type: "category",
          label: "Introduction",
          collapsed: true,
          items: [
            "spring/introduction/introduction",
            "spring/introduction/spring-ecosystem-overview",
            "spring/introduction/maven-build-tool",
            "spring/introduction/create-maven-project",
          ],
        },
        {
          type: "category",
          label: "Spring Framework",
          items: [
            "spring/springframework/spring-core",
            "spring/springframework/spring-beans",
            "spring/springframework/spring-dependency",
            "spring/springframework/spring-configuration",
            "spring/springframework/create-spring-projects",
            "spring/springframework/simple-spring-project",
            "spring/springframework/spring-web",
          ],
        },
        {
          type: "category",
          label: "SpringBoot",
          items: [
            "spring/springboot/introduction",
            "spring/springboot/springboot_starter",
            "spring/springboot/rest_api",
            "spring/springboot/api-versioning",
            "spring/springboot/springboot_data",
            "spring/springboot/springboot_h2_database",
            "spring/springboot/springboot_mysql_database",
            "spring/springboot/create_spring_boot_project",
          ],
        },
      ],
    },
  ],

  pythonSidebar: [
    {
      type: "category",
      label: "Python",
      collapsible: false,
      className: "sidebar-python-icon",
      items: [
        {
          type: "category",
          label: "Introduction",
          collapsed: true,
          items: [
            "python/introduction/introduction",
          ],
        },
      ]
    },
  ],
};
