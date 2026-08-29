---
title: Introduction
---

# Introduction

Spring Boot helps you to create stand-alone, production-grade Spring-based applications that you can run. We take an opinionated view of the Spring platform and third-party libraries, so that you can get started with minimum fuss. Most Spring Boot applications need very little Spring configuration.

![Key Milestone in java's early history](../../../static/assets/spring/SpringBootApplication.png)

Above Main method class in the springboot application this annotation-
@SpringBootApplication is a shortcut annotation that combines three
annotations:
- @SpringBootConfiguration Marks this class as a configuration class.
- @EnableAutoConfiguration - Automatically configure? pring Boot based on the
dependencies.
- @ComponentScan Scans and registers Spriny components (like @Component,
@Service, etc.).

The main method serves as the application's entry point, following standard Java conventions. It calls SpringApplication.run(), which bootstraps the Spring Boot application—starting Spring itself and the embedded Tomcat server. We pass BackendApplication.class to identify the main Spring component
and include args to forward any command-line arguments.
```java

package com.developerportfolio.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

}

```
```java
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Inherited
@SpringBootConfiguration
@EnableAutoConfiguration
@ComponentScan(excludeFilters = { @Filter(type = FilterType.CUSTOM, classes = TypeExcludeFilter.class),
		@Filter(type = FilterType.CUSTOM, classes = AutoConfigurationExcludeFilter.class) })
public @interface SpringBootApplication {}
```

## SpringBoot Principle

Spring Boot primarily follows the principle of "Convention over Configuration". This means, Spring Boot gives you sensible defaults so you don't need to manually configure everything

How Does Auto-configuration Work?
1. You add a Spring Boot Starter dependency (e.g., spring-boot-starter-web).
2. Spring Boot automatically detects what you need and configures it for you.
3. You can override the default settings if needed.

For example, If spring-boot-starter-web is present , Spring Boot assumes:
- The app is a web application.
- It starts an embedded Tomcat server on port 8080.
- It creates a default DispatcherServlet for handling requests.

Mentioning debug=true will print the Autoconfiguration report on the console.
```properties title="application.properties"

Server.port=8080
server.servlet.context-path=/
logging.IeveI.root=INFO
debug = true

```