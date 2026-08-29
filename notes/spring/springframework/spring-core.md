---
title: Spring Core
---

# Spring Core

## What is Spring Core ?
Spring Core is the foundation of the entire Spring ecosystem. It provides the fundamental principles, base classes, and core mechanisms that power all other Spring modules and projects. The entire Spring Framework and its related projects are built on top of Spring Core.

## Key Components of Spring Core
- IOC (Inversion Of Control) — Shifts control of Object creation to the Spring Container.
- DI (Dependency Injection) - Manages dependencies automatically, reducing tight coupling.
- Beans — Objects managed by the Spring IoC container.
- IOC Container — The core mechanism that creates, manages, and provides dependencies for beans.
- Context - Provides runtime configuration and manages the lifecycle of beans.

## Inversion of Control (IOC)
Inversion of Control (IOC) is a software design principle that defines how objects are created and managed in a program. It
doesn't create the objects itself but outlines a way for their creation and dependency management.  
With IoC, the control Flow of the program is reversed. Instead of the programmer managing the flow of the application, a
framework or service takes over this responsibility, ensuring objects and their dependencies are handled automatically.

- Normally, in Java, we create objects manually using `new` keyword.
- With IoC Spring manages object creation and dependencies automatically.
- It reduces manual coding and makes applications more flexible.

## Dependency Injection (DI)
Dependency Injection is a design pattern used to implement Inversion of Control (IOC).  
With Dependency Injection, the responsibility of creating and managing objects is transferred from the application to the Spring IoC container. This approach reduces coupling between objects by allowing the framework to dynamically provide the required dependencies at runtime.

- DI is a way of providing dependencies to a class instead of creating them inside the class.
- Helps in bringing loose coupling between objects
- Spring automatically injects required objects.

## Beans 
A Spring Bean is any normal Java class that is instantiated and managed by the Spring IoC (Inversion of Control) container. 
### How Beans are created 
Beans instantiated by the container based on the configuration
metadata developer provide, which can be using:
- XML configurations (Legacy approach)
- Annotation-based configuration (e.g.,`@Component`, `@Service`)
- Java-based configuration (via `@Configuration` and `@Bean` methods)  

### Bean Life Cycle management**
The Spring IoC container manages the entire lifecycle of a bean, including its creation, initialization, scope, and destruction.
It also ensures that any required dependencies are injected into the bean as needed.

## Spring IoC Container (BeanFactory)
The IoC (Inversion of Control) Container is the core of the Spring Framework. Its main job is to manage the objects (also known as Spring Beans) in your application.  
It is responsible for
- Dependency Injection: Managing object creation and wiring dependencies between objects
- Bean Management: Creating, configuring, and assembling beans based on configuration metadata
- Lifecycle Management: Handling the complete lifecycle of beans From instantiation to destruction.

The IoC Container is represented by the **BeanFactory** interface, which provides the basic Functionality for managing beans. (org.springfråmework.beans.factory.BeanFactory)

The root interface (**BeanFactory**) for accessing a Spring bean container.  

This is the basic client view of a bean container; further interfaces such as **ListableBeanFactory** and **org.springframework.beans.factory.config.ConfigurableBeanFactory** are available for specific purposes.  

This interface is implemented by objects that hold a number of bean definitions, each uniquely identified by a String name. Depending on the bean definition, the factory will return either an independent instance of a contained object (the Prototype design pattern), or a single shared instance (a superior alternative to the Singleton design pattern, in which the instance is a singleton in the scope of the factory). Which type of instance will be returned depends on the bean factory configuration.

## Spring Context (ApplicationContext)
The Spring Context (org.springFramework.context.ApplicationContext) is a more advanced container that:
- Extends BeanFactory: Inherits all IoC Container capabilities
- Adds Enterprise Features:  
    ✓ Internationalization Support (i18n) - Message sources for multiple languages.  
    ✓ Application Events - Publish / listen to events inside.  
    ✓ Resource Loading - Read resources from classpath, filesystem, URL.  
    ✓ Environment & Profiles - application.properties, active profiles, etc.  
    ✓ Auto-scan & Annotations - Component Scanning.  
    ✓ AOP Integration - Aspect Oriented Programming support.  


```bash
BeanFactory
|
├──extends── ListableBeanFactory
│ 
│
├──extends── HierarchicalBeanFactory,
├──extends── SingletonBeanRegistry
|                    ^                ___________________________
|                    └───extends─────|ConfigurableBeanFactory,   |
├───────extends──────────────────────|ListableBeanFactory,       | 
└───────extends──────────────────────|AutowireCapableBeanFactory,|
|                                    └───────────────────────────
|                                               ^
|                                               └──extends──── ConfigurableListableBeanFactory
|
|                                     ___________________________
|                                    | EnvironmentCapable,       |
├───────extends──────────────────────| ListableBeanFactory,      | 
└───────extends──────────────────────| HierarchicalBeanFactory,  |
                                     | MessageSource,            |
                                     | ApplicationEventPublisher,|
                                     └───────────────────────────   
                                                ^
                                                └──extends──── ApplicationContext       
```

## Stereotype Annotations

These mark a class as a Spring-managed bean and indicate its role:

|           Annotation              |           Purpose            |
|-----------------------------------|------------------------------|
| `@Component`                      | Generic Spring-managed bean  |
| `@Service`                        | Business/service logic layer |
| `@Repository`                     | Data access layer            |
| `@Controller` / `@RestController` | Web layer                    |


```mermaid 
flowchart TD

A["spring-core"]

A --> B["spring-beans"]

B --> C["spring-context"]

C --> D["spring-web"]

D --> E["spring-webmvc"]

%% Beans annotations
B --> B1["@Autowired"]
B --> B2["@Qualifier"]
B --> B3["@Value"]
B --> B4["@Lookup"]

%% Context annotations
C --> C1["@Component"]
C --> C2["@Service"]
C --> C3["@Repository"]
C --> C4["@Controller"]
C --> C5["@Configuration"]
C --> C6["@Bean"]
C --> C7["@ComponentScan"]
C --> C8["@Primary"]
C --> C9["@Scope"]

%% Jakarta
J["jakarta.annotation-api"]

J --> J1["@PostConstruct"]
J --> J2["@PreDestroy"]
```