---
title: Spring Dependency
---

# Spring Dependency
In Java web applications, objects often delegate tasks to other objects, creating dependencies between them.  
Similarly, in Spring, when we define multiple beans, some beans may rely on others to function correctly. Bean Wiring is the process Of connecting these dependent beans within the Spring IOC container.  
Manually managing these dependencies can become complex, so Spring provides automatic wiring (Autowiring)
to simplify the process.

## Wiring Beans

When one bean depends on another inside a `@Configuration` class, Spring lets you wire that dependency in two ways: passing it as a **method parameter**, or making a **direct method call** to the other `@Bean` method. Both achieve the same result because Spring enhances (proxies) `@Configuration` classes — calling a `@Bean` method directly still returns the single shared instance from the container instead of creating a new object.

### Technique 1: Method Call

The dependency is obtained by calling the other `@Bean` method directly, as if it were a regular Java method call.  
Since the Car bean depends on the Engine bean, Spring will always instantiate the Engine bean first before creating the Car bean.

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

### Technique 2: Method Parameter

The dependency is declared as a parameter, and Spring resolves and injects the matching bean automatically — similar to how constructor injection works with `@Autowired`.

Spring injects the Engine bean into the Car bean using Dependency Injection, ensuring seamless management of dependencies. Additionally, Spring guarantees that only one instance of the Engine bean is created and that it is instantiated first, since the Car bean depends on it.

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
 
Autowiring is a feature in Spring that automatically injects dependencies. It's driven by the `@Autowired` annotation.
 
Spring provides three main ways to perform autowiring:
 
1. By Field Injection (`@Autowired` on field)
2. By Setter Injection (`@Autowired` on setter method)
3. By Constructor Injection (`@Autowired` on constructor)

`"@Autowired(required=false)"` will help to avoid the NoSuchBeanDefinitionException if the bean is not available during Autowiring process.
### By Field Injection (@Autowired on Field)

Spring looks for a matching bean type and injects it automatically. Simple and commonly used method.
 
```java
@Component
class Engine { }
 
@Component
class Car {
    @Autowired
    private Engine engine;
}
```
When multiple beans match for autowiring by type,@Primary gives one bean higher preference so it's chosen automatically as the default.

```java 
@Component("petrolEngine")
class PetrolEngine implements Engine { }

@Component("dieselEngine")
@Primary
class DieselEngine implements Engine { }

@Component
class Car {
    @Autowired
    private Engine engine;
}
```

If multiple beans of the same type exist, we use `@Qualifier`to specify the exact bean. Helps when multiple beans of the same type exist. Avoids ambiguity in autowiring.

```java 
@Component("petrolEngine")
class PetrolEngine implements Engine { }

@Component("dieselEngine")
class DieselEngine implements Engine { }

@Component
class Car {
    @Autowired
    @Qualifier("dieselEngine")
    private Engine engine;
}
```

This is the shortest to write, but it's generally discouraged in production code:
- The field can't be `final`, so the object is mutable after construction. If Spring injects via field, you cannot write: `"private final AccountService accountService"`. So, you cannot guarantee the dependency is always available. It may be accidentally changed later.
- Dependencies aren't visible without inspecting the class body.
- It's harder to unit test without using Spring or reflection-based mocking
- If Spring Fails to inject, the object can still be created, and you might get NullPointerException at runtime.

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
 When multiple beans match for autowiring by type,@Primary gives one bean higher preference so it's chosen automatically as the default.
```java 
@Component("petrolEngine")
class PetrolEngine implements Engine { }

@Component("dieselEngine")
@Primary
class DieselEngine implements Engine { }

@Component
class Car {
    private Engine engine;
 
    @Autowired
    public void setEngine(Engine engine) {
        this.engine = engine;
    }
}
```
If multiple beans of the same type exist, we use `@Qualifier`to specify the exact bean. Helps when multiple beans of the same type exist. Avoids ambiguity in autowiring.

```java 
@Component("petrolEngine")
class PetrolEngine implements Engine { }

@Component("dieselEngine")
class DieselEngine implements Engine { }

@Component
class Car {
    private Engine engine;

    @Autowired
    @Qualifier("dieselEngine")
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
 When multiple beans match for autowiring by type,@Primary gives one bean higher preference so it's chosen automatically as the default.

```java 
@Component("petrolEngine")
class PetrolEngine implements Engine { }

@Component("dieselEngine")
@Primary
class DieselEngine implements Engine { }

@Component
class Car {
    private final Engine engine;
 
    @Autowired
    Car(Engine engine) {
        this.engine = engine;
    }
}
```

If multiple beans of the same type exist, we use `@Qualifier`to specify the exact bean. Helps when multiple beans of the same type exist. Avoids ambiguity in autowiring.

```java 
@Component("petrolEngine")
class PetrolEngine implements Engine { }

@Component("dieselEngine")
class DieselEngine implements Engine { }

@Component
class Car {
    private final Engine engine;
 
    @Autowired
    @Qualifier("dieselEngine")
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

### @DependsOn

- @DependsOn tells Spring that a particular bean depends on one or more other beans it ensures thos beans are initializes first, even if they are not directly injected.
- Works with all sterotype annotations: @Component, @Service, @Repositor, @Controller
- Still only controls initialization order, not destruction order
- Should be used only when necessary to avoid tightly coupling beans by startup sequence
```java
@Configuration
class Appconfig{
    @Bean
    public Engine engine(){
        return new Engine();
    }

    @Bean
    @DependsOn("engine")
    public Vehicle vehicle(){
        return new Vehicle();
    }

}
```
**Avoiding Circular dependencies**
A circular dependency occurs when two or more beans depend on each other directly or indirectly. Spring cannot resolve dependencies and throws an UnsatisfiedDependencyException. This usually happens in constructor-based injection.

### @Primary vs @Qualifier
If @Primary is used, you do not need to use @QualiFier explicitly. Spring will automatically select the@Primary bean when multiple beans of the same type exist. However, there are cases where @Qualifier is still needed, even when @Primary is defined.

|Annotation |                         When to Use?                              |                                      How It Works                                  |
|-----------|-------------------------------------------------------------------|------------------------------------------------------------------------------------| 
|@Primary   | When you have a default bean that should be used most of the time.|Spring automatically selects the @Primary bean if no specific qualifier is provided.|
|@Qualifier |When you need to explicitly specify, which bean to use.            |Overrides @Primary and allows selecting a specific bean when multiple exist.        |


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
 
Constructor injection is the preferred style — it keeps dependencies explicit and makes classes easier to test. Field injection (`@Autowired` directly on a field) works but is best avoided in production code.

