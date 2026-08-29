---
title: Create SpringBoot Project
---

# Create SpringBoot Project

Using IDE: IntelliJ Idea
1. Click on `File`.
2. Select `New` 
3. Click on `Project...`
4. After click New dialog appear. We simply need to fill these details: 

		**From Generators**: We need to select `Spring Boot`

		**Name:** `backend`  
		**Location:** `E:\MyPortfolio\projects\Application`  
		**Language:** `Java` [Java | Kotlin | Groovy]  
		**Type:** `Maven` [`Gradle-Groovy` | `Gradle-Kotlin` | `Maven`, ]  
		**Group:** `com.developerportfolio`  
		**Artifact:** `backend` [same as Name of the project]  
		**Package name:** `com.developerportfolio.backend`  
		**JDK:** `corretto-25`  
		**Java:** `25`  
		**Packaging:** `Jar` [Jar | War]  
		**Configuration:** `Properties` [Properties | YAML]  

5. Click on `Next`. 
6. Select all dependency:
	- Developer Tools [Spring Boot DevTools, Lombok, Docker Compose Support]
	- Web [Spring Web]
	- Security [Spring Security]
	- SQL [Spring Data JPA, MySQL Driver]
	- I/O [Validation]

We will get a brand new Maven Project.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Initial SetUp

<Tabs>
<TabItem value="pom" label="pom.xml">

```xml title=pom.xml

<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<parent>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-parent</artifactId>
		<version>4.1.0</version>
		<relativePath/> <!-- lookup parent from repository -->
	</parent>
	<groupId>com.developerportfolio</groupId>
	<artifactId>backend</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name/>
	<description/>
	<url/>
	<licenses>
		<license/>
	</licenses>
	<developers>
		<developer/>
	</developers>
	<scm>
		<connection/>
		<developerConnection/>
		<tag/>
		<url/>
	</scm>
	<properties>
		<java.version>25</java.version>
	</properties>
	<dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-webmvc</artifactId>
        </dependency>

        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-docker-compose</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-webmvc-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <executions>
                    <execution>
                        <id>default-compile</id>
                        <phase>compile</phase>
                        <goals>
                            <goal>compile</goal>
                        </goals>
                        <configuration>
                            <annotationProcessorPaths>
                                <path>
                                    <groupId>org.projectlombok</groupId>
                                    <artifactId>lombok</artifactId>
                                </path>
                            </annotationProcessorPaths>
                        </configuration>
                    </execution>
                    <execution>
                        <id>default-testCompile</id>
                        <phase>test-compile</phase>
                        <goals>
                            <goal>testCompile</goal>
                        </goals>
                        <configuration>
                            <annotationProcessorPaths>
                                <path>
                                    <groupId>org.projectlombok</groupId>
                                    <artifactId>lombok</artifactId>
                                </path>
                            </annotationProcessorPaths>
                        </configuration>
                    </execution>
                </executions>
            </plugin>
        </plugins>
    </build>

</project>

```

</TabItem>
<TabItem value="main" label="BackendApplication.java">

```java title="BackendApplication.java"
package com.developerportfolio.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// this accept exclude to exclude any class or list of class
@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

}
```
</TabItem>
<TabItem value="properties" label="application.properties">

```properties title="application.properties"
spring.application.name=backend
server.port=8081
server.servlet.context-path=/backend
# To see the auto configuration that is happening behind the scene
debug=true 
```
</TabItem>
</Tabs>

To know more about these properties `application.properties` [Explore More](https://docs.spring.io/spring-boot/appendix/application-properties/index.html)


## In Memory Database : H2
for this we have to select dependency:
- SQL [H2 Database]
- application.properties
	1. Configure logging.pattern.console to customize the console log format, making logs easier to read and follow in a structured/systematic way.
- In pom.xml, we need to check this dependency(spring-boot-h2console): It comes with H2 Database, so we can access the db from [url](http://localhost:8080/h2-console). 
<Tabs>
<TabItem value="pom" label="pom.xml">

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<parent>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-parent</artifactId>
		<version>4.1.0</version>
		<relativePath/> <!-- lookup parent from repository -->
	</parent>
	<groupId>com.developerportfolio</groupId>
	<artifactId>backend</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name/>
	<description/>
	<url/>
	<licenses>
		<license/>
	</licenses>
	<developers>
		<developer/>
	</developers>
	<scm>
		<connection/>
		<developerConnection/>
		<tag/>
		<url/>
	</scm>
	<properties>
		<java.version>25</java.version>
	</properties>
	<dependencies>
		<!-- This dependency comes with H2 Database: To access the H2 Database -->
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-h2console</artifactId>
		</dependency>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-webmvc</artifactId>
		</dependency>
		<dependency>
			<groupId>com.h2database</groupId>
			<artifactId>h2</artifactId>
			<scope>runtime</scope>
		</dependency>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-webmvc-test</artifactId>
			<scope>test</scope>
		</dependency>
	</dependencies>

	<build>
		<plugins>
			<plugin>
				<groupId>org.springframework.boot</groupId>
				<artifactId>spring-boot-maven-plugin</artifactId>
			</plugin>
		</plugins>
	</build>

</project>
```

</TabItem>

<TabItem value="Properties" label="application.properties">

```properties title="application.properties"
spring.application.name=backend
# Custom logging pattern and custom color
logging.pattern.console=${CONSOLE_LOG_PATTERN:%green(%d{HH:mm:ss.SSS}) %blue(%-5level) %red([%thread]) %yellow(%logger{15}) - %cyan(%msg%n)}
# Set Up for In Memory H2 Database
spring.h2.console.enabled=true
# To change the custom path of access url
spring.h2.console.path=/h2-console
# In memory based url for H2 Database
spring.datasource.url=jdbc:h2:mem:testdb
# File based url for H2 Database
spring.datasource.url=jdbc:h2:file:C:\\Users\\vimal\\Desktop\\mysqldb_data\\dbName;AUTO_SERVER=true
spring.datasource.user=sa
spring.datasource.password=
spring.datasource.driver-class-name=org.h2.Driver
# Change the locations for schema, data SQL files and setting the initialization mode
# embedded mode is for the memory based, so for file based it will not let build db data
spring.sql.init.mode=embedded
# always mode is for the file based, need to commented when started again the server to avoid error for data duplication
spring.sql.init.mode=always
spring.sql.init.schema-locations=classpath:sql/dbName-schema.sql
spring.sql.init.data-locations=optional:classpath:sql/dbName-data.sql
```
</TabItem>
</Tabs>

## MYSQL Database
To Set up MySQL Database using Docker run this command:

```bash
docker run -p 3307:3306 --name=applicationdb -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=application -v C://Users//vimal//Desktop//mysqldb//application:/var/lib/mysql -d mysql
```

## API Versioning

	1. Create a config package to keep application-level configuration classes.
	2. Create a `WebConfig` class inside the config package.
	3. Make `WebConfig` implement `WebMvcConfigurer`.
	4. Override the appropriate methods for:
		API Versioning — configure how different API versions are resolved and mapped.
		Path Matching — configure how Spring MVC matches controller/request paths for REST APIs.
	5. Keep API-versioning configuration separate from controllers so that versioning behavior is centralized and easier
	to maintain.