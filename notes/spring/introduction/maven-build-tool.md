---
title: Maven Build Tool
---

#  Maven Build Tool
We have to simply tell Maven project's requirement (dependencies) in one file called `pom.xml`.
Maven downloads dependencies from a central place on the internet called `Maven Central Repository`.  
Once downloaded, these libraries are stroed on your machine in Maven Folder called `local repository`. [~/.m2/repository]


```mermaid
flowchart LR
    A((pom.xml))
    A -- Dependencies --> B["Maven Local Repository<br/>~/.m2/repository"]
    B -- Not found? --> C["Maven Central Repository<br/>Internet Storage"]
    C -- Download JARs --> D["Add to Project Classpath"]
    D --> E{{Build<br/>Test<br/>Package<br/>Run}}
```
Maven will:
Search for the library
- Download it automatically
- Download all its required libraries (called transitive dependencies)
- Keep them in the correct classpath
Apart from dependency management, Maven can:
- Compile your Java code
- Run unit tests
- Package applications (JARIWAR)
- Create reports
- Deploy artifacts

## Maven project structure:

```bash
📦 MyProject
│
├── 📁 src
│   ├── 📁 main
│   │   ├── 📁 java                  # Java source code
│   │   ├── 📁 resources             # Properties, YAML, XML, SQL, etc.
│   │   └── 📁 webapp                # HTML, JSP, CSS, JS (Optional)
│   │
│   └── 📁 test
│       ├── 📁 java                  # Unit & Integration Tests
│       └── 📁 resources             # Test Resources
│
├── 📁 target                        # Generated Build Output
│   ├── 📁 classes
│   ├── 📁 test-classes
│   ├── 📁 generated-sources
│   ├── 📁 surefire-reports
│   ├── 📦 *.jar / *.war
│   └── 📄 ...
│
├── 📄 pom.xml                       # Project Object Model (Dependencies & Build)
├── ⚙️ mvnw                           # Maven Wrapper (Linux/macOS)
├── ⚙️ mvnw.cmd                       # Maven Wrapper (Windows)
├── 📁 .mvn                          # Maven Wrapper Configuration
│
├── 🚫 .gitignore
├── 📘 README.md
└── 📜 LICENSE
```


```mermaid
flowchart LR
    A["mvn validate<br/>✔ Checks if our project is correctly configured"]
        --> B["mvn compile<br/>📄 .java → .class"]

    B --> C["mvn test<br/>🧪 Run Unit Tests"]

    C --> D["mvn package<br/>📦 Build JAR/WAR"]

    D --> E["mvn verify<br/>✅ Integration & Quality Checks"]

    E --> F["mvn install<br/>📁 Save Artifact to Local Repository"]

    F --> G["mvn deploy<br/>☁️ Publish to Remote Repository"]
```