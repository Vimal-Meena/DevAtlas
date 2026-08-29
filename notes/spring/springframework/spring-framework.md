---
title: Spring Framework
---

# Spring Core / Framework Fundamentals

Last Updated: August 2, 2026

## IoC & DI Concepts

Inversion of Control (IoC) is Spring's core design principle: instead of your code creating and managing its own objects, an external container does it for you.

Dependency Injection (DI) is how Spring implements IoC — dependencies are supplied to a class from outside rather than created by the class itself.

## Wiring Beans

When one bean depends on another inside a `@Configuration` class, Spring lets you wire that dependency in two ways: passing it as a **method parameter**, or making a **direct method call** to the other `@Bean` method. Both achieve the same result because Spring enhances (proxies) `@Configuration` classes — calling a `@Bean` method directly still returns the single shared instance from the container instead of creating a new object.

**Technique 1: Method Call**

The dependency is obtained by calling the other `@Bean` method directly, as if it were a regular Java method call.

```java
@Configuration
class AppConfig {

    @Bean
    public Engine engine() {
        return new Engine();
    }

    @Bean
    public Car car() {
        return new Car(engine());   // calls engine() directly
    }
}
```

Even though `engine()` is called like a normal method, Spring intercepts the call and returns the existing singleton bean rather than creating a new `Engine` — so both techniques are equivalent in outcome.

**Technique 2: Method Parameter**

The dependency is declared as a parameter, and Spring resolves and injects the matching bean automatically — similar to how constructor injection works with `@Autowired`.

```java
@Configuration
class AppConfig {

    @Bean
    public Engine engine() {
        return new Engine();
    }

    @Bean
    public Car car(Engine engine) {   // Spring injects the Engine bean here
        return new Car(engine);
    }
}
```
Spring calls `car(engine())` and injects the `Engine` bean automatically — you just declare the dependency as a method parameter.

Method parameter injection is generally preferred, since it works correctly even if the dependency's `@Bean` method lives in a different `@Configuration` class, whereas a direct method call only works within the same class.

**Annotations used:**

`@Configuration` — marks a class as a source of bean definitions for the Spring container.

```java
@Configuration
class AppConfig { }
```

`@Bean` — marks a method whose return value should be registered as a bean in the container.

```java
@Bean
public Engine engine() {
    return new Engine();
}
```


## Autowiring
 
Autowiring is the mechanism Spring uses to automatically resolve and inject a bean's dependencies from the container, without you manually specifying which bean goes where. It's driven by the `@Autowired` annotation.
 
Spring provides three main ways to perform autowiring:
 
1. By Field Injection (`@Autowired` on field)
2. By Setter Injection (`@Autowired` on setter method)
3. By Constructor Injection (`@Autowired` on constructor)
### By Field Injection (@Autowired on Field)
 
The dependency is injected directly into the field, without a constructor or setter. Spring uses reflection to set the field's value after the bean is created.
 
```java
@Component
class Engine { }
 
@Component
class Car {
    @Autowired
    private Engine engine;
}
```
 
This is the shortest to write, but it's generally discouraged in production code:
- The field can't be `final`, so the object is mutable after construction
- Dependencies aren't visible without inspecting the class body
- It's harder to unit test without using Spring or reflection-based mocking
### By Setter Injection (@Autowired on Setter Method)
 
The dependency is injected by calling a setter method after the bean is instantiated. Useful when a dependency is optional or needs to be reconfigured after creation.
 
```java
// Engine.java
@Component
class Engine{

}
// Car.java
@Component
class Car {
    private Engine engine;
 
    @Autowired
    public void setEngine(Engine engine) {
        this.engine = engine;
    }
}
```
 
This allows the dependency to be changed later by calling the setter again, but like field injection, the field can't be `final`, and the object can technically exist in a partially-constructed state before the setter runs.
 
### By Constructor Injection (@Autowired on Constructor)
 
The dependency is passed in through the class's constructor, so the object is fully created with all its required dependencies already set.
 
```java
@Component
class Car {
    private final Engine engine;
 
    @Autowired
    Car(Engine engine) {
        this.engine = engine;
    }
}
```
 
This is the **recommended approach**:
- Supports `final` fields, making dependencies immutable once set
- Makes required dependencies explicit and visible in the constructor signature
- Makes unit testing easy — dependencies can be passed directly without needing Spring or reflection
- `@Autowired` is optional here if the class has only one constructor; Spring uses it automatically
### How Spring Resolves the Match
 
Regardless of which injection technique is used, Spring resolves the bean to inject the same way:
 
Spring autowires **by type** first. If exactly one bean of the required type exists, it's injected directly. If multiple beans of the same type exist, Spring falls back to matching **by name** (the parameter/field name against bean names), and if that's still ambiguous, it throws a `NoUniqueBeanDefinitionException` — unless you disambiguate with `@Qualifier` or mark one bean `@Primary`.
 
```java
@Component("dieselEngine")
class DieselEngine implements Engine { }
 
@Component("electricEngine")
class ElectricEngine implements Engine { }
 
@Component
class Car {
    private final Engine engine;
 
    Car(@Qualifier("electricEngine") Engine engine) {
        this.engine = engine;
    }
}
```
When multiple beans match for autowiring by type,@Primary gives one bean higher preference so it's chosen automatically as the default.

```java
@Component("dieselEngine")
@Primary
class DieselEngine implements Engine { }
 
@Component("electricEngine")
class ElectricEngine implements Engine { }
 
@Component
class Car {
    private final Engine engine;
 
    Car(Engine engine) {
        this.engine = engine;
    }
}
 
### Optional Dependencies
 
By default, Spring throws an error at startup if no matching bean is found. Marking the dependency as not required allows the application to start even if the bean is missing.
 
```java
@Autowired(required = false)
private NotificationService notificationService;
```
 
**Annotations used:**
 
`@Autowired` — tells Spring to inject a matching bean automatically; can be applied on fields, setters, or constructors.
 
```java
@Autowired
Car(Engine engine) {
    this.engine = engine;
}
```
 
`@Qualifier` — used alongside `@Autowired` when more than one bean of the same type exists, to specify exactly which one to inject.
 
```java
Car(@Qualifier("electricEngine") Engine engine) {
    this.engine = engine;
}
```
 
`@Primary` — marks one bean as the default choice when multiple candidates of the same type exist, so `@Qualifier` isn't needed at every injection point.
 
```java
@Component
@Primary
class ElectricEngine implements Engine { }
```
 

## expample

```java
// Without DI
class Car {
    Engine engine = new Engine();
}

// With DI (constructor injection)
class Car {
    private final Engine engine;

    Car(Engine engine) {
        this.engine = engine;
    }
}
```

Constructor injection is the preferred style — it keeps dependencies explicit and makes classes easier to test. Field injection (`@Autowired` directly on a field) works but is best avoided in production code.

## ApplicationContext / IoC Container

The IoC Container creates beans, injects their dependencies, and manages their lifecycle. `ApplicationContext` is the standard implementation used in almost all Spring projects.

```java
ApplicationContext context =
    new AnnotationConfigApplicationContext(AppConfig.class);

Car car = context.getBean(Car.class);
```

In a Spring Boot app, the `ApplicationContext` is created and managed automatically when the application starts — you rarely interact with it directly.

## Beans

A bean is simply an object that Spring creates and manages, instead of it being created manually with `new`.

```java
@Component
class Engine { }
```

By default, a bean is a singleton — one shared instance per application context. Other scopes (`prototype`, `request`, `session`) exist for specific cases but are used far less often in typical applications.

## Bean Lifecycle

Spring manages a bean from creation to destruction. The two hooks most commonly used:

```java
@Component
class DataSourceManager {

    @PostConstruct
    public void init() {
        // runs after dependencies are injected
    }

    @PreDestroy
    public void cleanup() {
        // runs before the bean is destroyed
    }
}
```

## Configuration Styles

|       Style      |                                                    Description                                                                   |
|------------------|----------------------------------------------------------------------------------------------------------------------------------|
| Annotation-based | Beans auto-detected via `@Component` and scanned automatically — the standard approach in Spring Boot                            |
| Java Config      | Beans defined explicitly in a `@Configuration` class using `@Bean` methods — commonly used for third-party classes you don't own |
| XML Config       | Legacy approach, rarely used in new projects                                                                                     |

Java Config Style: In this there will be a configuration class. 
```java
// AppConfig.java
// Indicates that a class declares one or more @Bean methods and may be processed by the Spring container to generate bean definitions and service requests for those beans at runtime
@Configuration
public class AppConfig {

    @Bean
    public MyBean myBean() {
        // instantiate, configure and return bean ...
    }
}
```

## Stereotype Annotations

These mark a class as a Spring-managed bean and indicate its role:

| Annotation | Purpose |
|---|---|
| `@Component` | Generic Spring-managed bean |
| `@Service` | Business/service logic layer |
| `@Repository` | Data access layer |
| `@Controller` / `@RestController` | Web layer |

```java
@Service
class UserService {
    private final UserRepository userRepository;

    UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
```

## References

- Spring Framework — Core Technologies: https://docs.spring.io/spring-framework/reference/core.html
- Spring Framework — IoC Container: https://docs.spring.io/spring-framework/reference/core/beans.html