---
title: Spring Ecosystem Overview
---
# Spring Ecosystem Overview

Last Updated: August 2, 2026  

## The Big Picture

Spring isn't one single library — it's a large ecosystem of projects, all built on top of one common foundation: Spring Framework (specifically its Core module with IoC/DI). Every other Spring project depends on Spring Core and extends it to solve a specific problem: web apps, security, data access, messaging, microservices, batch processing, and more.

```
            ┌──────────────────────────────────────────────────┐
            │   Spring Cloud, Batch, Integration,              │  ← Specialized solutions
            │   AI, GraphQL, Session, and more                 │
            ├──────────────────────────────────────────────────┤
            │  Spring Security │ Spring Data │ Spring  Web/MVC | ← Feature modules
            │                  │             │                 | 
            ├──────────────────────────────────────────────────┤
            │              Spring Boot                         │  ← Auto-config, opinionated setup
            ├──────────────────────────────────────────────────┤
            │            Spring Framework                      │  ← IoC, DI, AOP, Core
            │         (Core, Context, Beans)                   │
            └──────────────────────────────────────────────────┘
```

## Core Foundation

### Spring Framework

The base of the entire ecosystem. Provides IoC, DI, the ApplicationContext, AOP, and core infrastructure. Every other Spring project relies on beans, the IoC container, and dependency injection under the hood. Without Spring Framework, none of the other projects would exist — they all consume its container and DI mechanism.

### Spring Boot

Spring Boot does not replace Spring Framework — it sits on top of it and removes the need for manual configuration. It auto-configures beans based on what's on the classpath, bundles curated dependency sets called starters, embeds a servlet container (Tomcat/Jetty/Undertow/Netty), and provides production-ready defaults (health checks, metrics, externalized config, profiles). In practice, almost every modern Spring project is a Spring Boot project.

## Web Layer

### Spring MVC

Part of Spring Framework itself (not a separate project). Provides the traditional, servlet-based, blocking web/REST layer — `DispatcherServlet`, `@RestController`, `@RequestMapping`, view resolvers, etc. Spring Boot auto-configures this automatically when `spring-boot-starter-web` is present.

### Spring WebFlux

The reactive, non-blocking counterpart to Spring MVC, built on Project Reactor. Used for high-concurrency, event-driven, or streaming workloads. Auto-configured via `spring-boot-starter-webflux`.

### Spring HATEOAS

Adds support for building REST APIs that follow the HATEOAS principle (Hypermedia as the Engine of Application State) — responses include links to related resources/actions, not just raw data.

### Spring GraphQL

Provides GraphQL server support built on top of Spring Web/WebFlux, allowing GraphQL APIs to be built using the same annotation-driven, Spring-managed style as REST controllers.

### Spring Session

Manages user session information (e.g. login sessions) outside the servlet container — in Redis, JDBC, MongoDB, etc. — making sessions shareable across multiple application instances, which is essential for horizontally scaled/stateless deployments.

## Data Access Layer

### Spring Data

An umbrella project providing consistent, repository-based data access across many types of stores, removing most boilerplate DAO code. Sub-projects include:

- Spring Data JPA — relational databases via JPA/Hibernate
- Spring Data JDBC — simpler, more direct relational access without full JPA overhead
- Spring Data MongoDB — MongoDB document store
- Spring Data Redis — Redis key-value store, also used for caching and session storage
- Spring Data Elasticsearch — Elasticsearch search/indexing
- Spring Data Cassandra — Cassandra wide-column store
- Spring Data Neo4j — Neo4j graph database
- Spring Data R2DBC — reactive relational database access
- Spring Data REST — automatically exposes Spring Data repositories as REST endpoints

Repository beans created by Spring Data live in the same IoC container as everything else, so they can be injected into services exactly like any other bean.

## Security Layer

### Spring Security

Handles authentication and authorization for the application. Integrates using the same IoC container and heavily uses AOP (from Spring Core) to intercept requests and method calls for security checks. Supports form login, HTTP Basic, OAuth2/OpenID Connect, JWT-based authentication, method-level security, and CSRF/CORS handling. 

### Spring Vault

Provides integration with HashiCorp Vault for managing and injecting secrets (credentials, tokens, certificates) securely instead of storing them in plain configuration files.

## Messaging and Integration

### Spring AMQP

Provides support for AMQP-based messaging, most commonly used with RabbitMQ (`spring-boot-starter-amqp` / Spring for RabbitMQ).

### Spring for Apache Kafka

Provides integration with Apache Kafka for event-driven and streaming architectures, including producer/consumer templates and listener annotations.

### Spring Integration

Implements enterprise integration patterns (channels, routers, transformers, adapters) for connecting the application with other systems, files, messaging brokers, and external APIs in a declarative way.

### Spring Web Services

Supports building and consuming contract-first SOAP web services, relevant for integrating with legacy enterprise systems that still use SOAP/XML.

## Microservices and Cloud

### Spring Cloud

An umbrella project for building distributed systems and microservices on top of Spring Boot. Covers concerns such as service discovery, centralized configuration, API gateways, load balancing, circuit breakers, and distributed tracing. Common sub-projects include:

- Spring Cloud Config — centralized, externalized configuration across services
- Spring Cloud Gateway — API gateway/routing layer
- Spring Cloud Netflix (Eureka) — service discovery and registration
- Spring Cloud OpenFeign — declarative REST client for service-to-service calls
- Spring Cloud Circuit Breaker (Resilience4j integration) — fault tolerance and resilience patterns
- Spring Cloud Sleuth / Micrometer Tracing — distributed tracing across services
- Spring Cloud Stream — event-driven microservices built on messaging systems (Kafka, RabbitMQ)

## Batch and Scheduled Processing

### Spring Batch

Provides a framework for building robust, high-volume batch processing jobs — reading, processing, and writing large amounts of data in chunks, with restart, retry, and skip capabilities for failed records.

### Spring Statemachine

Provides support for implementing state machines within an application — useful for workflows with well-defined states and transitions (e.g. order processing, approval flows).

## Testing and Tooling

### Spring Test

Provides testing support integrated with the Spring container, including `@SpringBootTest`, `MockMvc` for testing web layers, and test-specific application context caching.

### Spring Shell

Allows building interactive command-line applications using the same Spring programming model (beans, DI, annotations) used elsewhere in the ecosystem.

## Emerging / Specialized Projects

### Spring AI

Provides abstractions for integrating large language models and AI capabilities (chat models, embeddings, vector stores, retrieval-augmented generation) into Spring applications using the familiar Spring programming model.

### Spring Modulith

Helps structure a single Spring Boot application into well-defined, loosely coupled modules — useful for teams wanting modular monolith architecture without jumping straight to microservices.

## The Common Thread

Every project in the ecosystem — Boot, MVC, Data, Security, Cloud, Batch, or any of the others listed above — relies on the same core mechanism: the Spring IoC Container creating and wiring beans. That is why they interoperate so smoothly. A `@Service` bean, a Spring Data `@Repository` bean, and a Spring Security `UserDetailsService` bean all live in the exact same `ApplicationContext` and can be injected into each other freely.

```
Your Controller (Spring MVC / WebFlux)
        │  @Autowired
        ▼
Your Service (Spring Core)
        │  @Autowired
        ▼
Your Repository (Spring Data)
        │
        ▼
  Database / External Store

     ▲
     │ intercepts requests/methods
Spring Security (AOP-based)
```

## Summary Table

| Project | Built On | Solves |
|---|---|---|
| Spring Framework | — (foundation) | IoC, DI, AOP, core infrastructure |
| Spring Boot | Spring Framework | Auto-config, fast setup, embedded servers |
| Spring MVC / WebFlux | Spring Framework | Web / REST layer (blocking / reactive) |
| Spring HATEOAS | Spring MVC/WebFlux | Hypermedia-driven REST APIs |
| Spring GraphQL | Spring Web | GraphQL API layer |
| Spring Session | Spring Framework | Externalized, shareable session management |
| Spring Data | Spring Framework | Data access / repository abstraction across stores |
| Spring Security | Spring Framework (AOP) | Authentication & authorization |
| Spring Vault | Spring Framework | Secrets management via HashiCorp Vault |
| Spring AMQP | Spring Framework | RabbitMQ-based messaging |
| Spring for Apache Kafka | Spring Framework | Kafka-based event streaming |
| Spring Integration | Spring Framework | Enterprise integration patterns |
| Spring Web Services | Spring Framework | Contract-first SOAP web services |
| Spring Cloud | Spring Boot | Microservices / distributed systems |
| Spring Batch | Spring Framework | Batch / bulk data processing |
| Spring Statemachine | Spring Framework | Workflow/state transition modeling |
| Spring Test | Spring Framework | Testing support for Spring-managed components |
| Spring Shell | Spring Framework | Interactive CLI applications |
| Spring AI | Spring Framework | LLM/AI integration |
| Spring Modulith | Spring Boot | Modular monolith architecture |

## Project-Specific Notes

This project may use any combination of the official Spring Boot starters below. Each starter is an official, Spring-maintained dependency bundle (group ID `org.springframework.boot`, artifact prefix `spring-boot-starter-`) that pulls in a pre-configured, version-compatible set of libraries for a given concern.

| Starter | What It Provides |
|---|---|
| `spring-boot-starter` | Core starter — auto-configuration, logging (Logback), YAML support; base for all other starters |
| `spring-boot-starter-web` | Spring MVC, embedded Tomcat, Jackson JSON binding, validation basics |
| `spring-boot-starter-webflux` | Reactive web stack (Spring WebFlux) with embedded Netty |
| `spring-boot-starter-web-services` | Contract-first SOAP web services (Spring Web Services) |
| `spring-boot-starter-websocket` | WebSocket support, including STOMP messaging |
| `spring-boot-starter-security` | Spring Security — authentication and authorization |
| `spring-boot-starter-oauth2-client` | OAuth2 / OpenID Connect client support |
| `spring-boot-starter-oauth2-resource-server` | OAuth2 resource server support (JWT/opaque token validation) |
| `spring-boot-starter-oauth2-authorization-server` | Building an OAuth2/OIDC authorization server |
| `spring-boot-starter-data-jpa` | Spring Data JPA + Hibernate for relational databases |
| `spring-boot-starter-data-jdbc` | Spring Data JDBC — simpler, non-ORM relational access |
| `spring-boot-starter-data-r2dbc` | Reactive relational database access |
| `spring-boot-starter-data-mongodb` | Spring Data MongoDB (blocking) |
| `spring-boot-starter-data-mongodb-reactive` | Spring Data MongoDB (reactive) |
| `spring-boot-starter-data-redis` | Spring Data Redis (blocking) |
| `spring-boot-starter-data-redis-reactive` | Spring Data Redis (reactive) |
| `spring-boot-starter-data-elasticsearch` | Spring Data Elasticsearch |
| `spring-boot-starter-data-cassandra` | Spring Data Cassandra (blocking) |
| `spring-boot-starter-data-cassandra-reactive` | Spring Data Cassandra (reactive) |
| `spring-boot-starter-data-neo4j` | Spring Data Neo4j graph database support |
| `spring-boot-starter-data-ldap` | Spring Data LDAP support |
| `spring-boot-starter-data-rest` | Automatically exposes Spring Data repositories as REST endpoints |
| `spring-boot-starter-jdbc` | Plain JDBC + HikariCP connection pooling (no Spring Data) |
| `spring-boot-starter-jooq` | jOOQ-based type-safe SQL access |
| `spring-boot-starter-validation` | Bean Validation (Hibernate Validator, `@Valid`) |
| `spring-boot-starter-actuator` | Production-ready monitoring endpoints (health, metrics, env, etc.) |
| `spring-boot-starter-cache` | Caching abstraction (`@Cacheable`, etc.) |
| `spring-boot-starter-amqp` | RabbitMQ messaging (Spring AMQP) |
| `spring-boot-starter-artemis` | JMS messaging via Apache ActiveMQ Artemis |
| `spring-boot-starter-integration` | Spring Integration enterprise integration patterns |
| `spring-boot-starter-batch` | Spring Batch for large-scale batch job processing |
| `spring-boot-starter-quartz` | Quartz Scheduler integration for scheduled jobs |
| `spring-boot-starter-mail` | Sending email via JavaMail |
| `spring-boot-starter-freemarker` | FreeMarker template engine for server-rendered views |
| `spring-boot-starter-thymeleaf` | Thymeleaf template engine for server-rendered views |
| `spring-boot-starter-mustache` | Mustache template engine for server-rendered views |
| `spring-boot-starter-groovy-templates` | Groovy Markup template engine for server-rendered views |
| `spring-boot-starter-hateoas` | Spring HATEOAS for hypermedia-driven REST APIs |
| `spring-boot-starter-graphql` | Spring GraphQL server support |
| `spring-boot-starter-rsocket` | RSocket protocol support for reactive messaging |
| `spring-boot-starter-jersey` | JAX-RS/Jersey as an alternative to Spring MVC for REST |
| `spring-boot-starter-log4j2` | Log4j2 as the logging implementation (replaces default Logback) |
| `spring-boot-starter-tomcat` | Embedded Tomcat (default, pulled in transitively by `-web`) |
| `spring-boot-starter-jetty` | Embedded Jetty server (alternative to Tomcat) |
| `spring-boot-starter-undertow` | Embedded Undertow server (alternative to Tomcat) |
| `spring-boot-starter-reactor-netty` | Embedded Netty server, used with WebFlux |
| `spring-boot-starter-test` | JUnit, Mockito, AssertJ, Spring Test, MockMvc |
| `spring-boot-devtools` | Hot reload and other developer-time conveniences (excluded from production builds) |
| `spring-boot-starter-parent` | Parent POM providing dependency and plugin version management (Maven projects) |

Note: Third-party (non-Spring-maintained) starters exist for other libraries and vendors, but they do not use the `spring-boot-starter-` prefix reserved for official artifacts — third-party starters instead follow the pattern `<project-name>-spring-boot-starter`. Only official starters are listed above.

The specific starters, Spring Cloud modules, and other ecosystem projects actually adopted by this project, along with the reasoning for each choice, should be documented here as they are added to the build file.

## References

- Spring Projects Directory: https://spring.io/projects
- Spring Framework Docs: https://docs.spring.io/spring-framework/reference/
- Spring Boot Docs: https://docs.spring.io/spring-boot/documentation.html
- Spring Boot Starters Reference: https://docs.spring.io/spring-boot/reference/using/build-systems.html#using.build-systems.starters
- Spring Data Docs: https://spring.io/projects/spring-data
- Spring Security Docs: https://docs.spring.io/spring-security/reference/
- Spring Cloud Docs: https://spring.io/projects/spring-cloud