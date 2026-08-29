---
title: Create Maven Project
---

# Create Maven Project

IDEs: IntelliJ Idea
1. Click on `File`.
2. Select `New` 
3. Click on `Project...`
4. On clicking the New Project dialog appear. We simply need to fill this  

**Name:** `MavenProjectDemo`
**Location:** `E:\MyPortfolio\Programming\Spring`
**Build System:** `Maven` [from the options- `IntelliJ`, `Maven`, `Gradle`]
**JDK:** corretto-latestVersion
In Advanced Settings
**GroupId:** `com.Programming.Spring`
**artifactId:** `MavenProjectDemo` [same as Name of the project]

5. Click on `Create`. We will get a brand new Maven Project.


project structure
```bash
📁MyProject/
│
├──📁.idea
│
├──📁.mvn
│
├── 📁src/
│   ├── 📁main/
│   │   ├── 📁java/
│   │   └── 📁resources/
│   │
│   └── 📁test/
│       └── 📁java/
│
├── 🚫.gitignore
└── 📄pom.xml 
```

Project Object Model (POM) - `pom.xml`

Every Maven project contains a pom.xml file.

It stores project metadata such as:

- Project name
- Version
- Group ID
- Artifact ID
- Packaging type
- Dependencies
- Plugins
- Build configuration

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.developerportfolio.Spring</groupId>
    <artifactId>ProjectDemo</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>25</maven.compiler.source>
        <maven.compiler.target>25</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

</project>
```