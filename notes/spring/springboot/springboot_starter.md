---
title: SpringBoot Starters
---

# SpringBoot Starters

## spring-boot-starter-webmvc
- spring-boot-starter:  Core starter, including auto-configuration support, logging and YAML
- spring-boot-starter-jackson : Starter for using Jackson
- spring-boot-starter-tomcat: Starter for using Tomcat as the embedded servlet container
- spring-boot-http-converter
- spring-boot-webmvc

```xml
<dependencies>
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-webmvc</artifactId>
	</dependency>
	<dependency>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-webmvc-test</artifactId>
		<scope>test</scope>
	</dependency>
</dependencies>
```

- Serialization → Converts Java objects into JSON (e.g., returning JSON from a REST controller).

- Deserialization → Converts JSON into Java objects (e.g., parsing request bodies into DTOs).

- Message Converters → Registers MappingJackson2HttpMessageConverter with Spring MVC so that @RestController methods can seamlessly send/receive JSON.

- Integration → Works with Spring Boot auto-configuration, so you don’t need to manually configure ObjectMapper.


## spring-boot-starter-data-jpa

- spring-boot-starter
- spring-boot-starter-jdbc : Starter for using JDBC with the HikariCP connection pool
- spring-boot-data-jpa
- spring-boot-jdbc

## spring-boot-starter-security
- spring-boot-starter
- spring-boot-security
- spring-aop