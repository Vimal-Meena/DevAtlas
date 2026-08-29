---
title: Spring Configuration
---

# Spring Configuration

## XML Based Configuration
Beans are defined in an external XML file, rather than in the Java code itself. The Spring container reads this file to know what beans to create and how to wire them together.

```xml
<!-- applicationContext.xml -->
<beans xmlns="http://www.springframework.org/schema/beans"
       xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
       xsi:schemaLocation="http://www.springframework.org/schema/beans
           http://www.springframework.org/schema/beans/spring-beans.xsd">

    <bean id="engine" class="com.example.Engine" />

    <bean id="car" class="com.example.Car">
        <constructor-arg ref="engine" />
    </bean>

</beans>
```

Loading this configuration:

```java
// AppMain.java
class AppMain{
    public static void main(String args[]){
        ApplicationContext context = new ClassPathXmlApplicationContext("applicationContext.xml"); 
    Car car = context.getBean(Car.class);
    }
}
```
### Key Elements

XML configuration doesn't use Java annotations directly — it uses XML tags to achieve the same outcomes. The most relevant ones:

#### &lt;bean&gt;

Declares a single bean, equivalent to `@Component` or a `@Bean` method. The `id` is the bean's name and `class` is its fully qualified class name.

```xml
<bean id="engine" class="com.example.Engine" />
```

#### &lt;constructor-arg&gt;

Specifies a value or reference to inject via the constructor — equivalent to constructor injection with `@Autowired`.

```xml
<bean id="car" class="com.example.Car">
    <constructor-arg ref="engine" />
</bean>
```

#### &lt;property&gt;

Specifies a value or reference to inject via a setter method — equivalent to setter injection.

```xml
<bean id="car" class="com.example.Car">
    <property name="engine" ref="engine" />
</bean>
```

#### &lt;bean&gt; with init-method / destroy-method

Equivalent to `@PostConstruct` / `@PreDestroy` in annotation-based config.

```xml
<bean id="dataSourceManager" class="com.example.DataSourceManager"
      init-method="init" destroy-method="cleanup" />
```

#### &lt;bean&gt; with scope

Equivalent to `@Scope`.

```xml
<bean id="reportGenerator" class="com.example.ReportGenerator" scope="prototype" />
```

#### &lt;context:component-scan&gt;

Bridges XML config with annotation-based config — tells Spring to also scan a package for `@Component`-annotated classes, so XML and annotations can be mixed in the same application.

```xml
<context:component-scan base-package="com.example.myapp" />
```

#### &lt;context:annotation-config&gt;

Enables processing of annotations like `@Autowired` and `@Qualifier` on beans that were themselves declared in XML — needed if you're wiring XML-declared beans but still want annotation-based injection to work between them.

```xml
<context:annotation-config />
```

#### &lt;import&gt;

Splits configuration across multiple XML files and combines them, similar to `@Import` in Java Config.

```xml
<import resource="datasource-config.xml" />
<import resource="security-config.xml" />
```

### Why It's Rarely Used Now

- More verbose than annotations or Java Config
- No compile-time checking — errors (like a typo in a class name) are only caught at runtime
- Harder to refactor safely (IDEs handle Java-based config much better)

## Java Based Configuration

Beans are declared explicitly inside a `@Configuration` class, using `@Bean` methods. Each method returns an object that Spring registers as a bean in the container.
- *@Configuration:* Indicates that a class declares one or more @Bean methods and may be processed by the Spring container to generate bean definitions and service requests for those beans at runtime.
- *@Bean:* Indicates that a method produces a bean to be managed by the Spring container.

```java
class OtherConfig{
    @Bean
    public Car car() { // bean name: "car"
        return new Car();
    }
}
@Configuration
@Import(OtherConfig.class)
class AppConfig{
    @Bean("electricEngine")
    @Description("This is Electric Engine.")
    public Engine engine1() { // bean name: engine1
        return new ElectricEngine();
    }
    
    // or equivalently
    @Bean(name = "electricEngine")
    public Engine engine2() { // bean name: engine2
        return new ElectricEngine();
    }

    @Primary
    @Bean({"electricEngine", "defaultEngine"})
    public Engine engine() {  // bean name: engine
        return new ElectricEngine();
    }
}
```
```java
class AppMain{
    public static void main(String args[]){
        var context = AnnotationConfigApplicationContext(AppConfig.class);
        Engine engine = context.getBean(Engine.class);//Error: NOUniqueBeanDefinitionException if @Primary annotation is not there
        Engine electricEngine = context.getBean("engine1", Engine.class);// To avoid Error, we can fetch the bean from the context by mentioning it's name
    }
}
```

### When to Use It

Java Config is mainly used for cases where annotation-based scanning doesn't apply:

- Configuring beans for third-party classes you don't own (so you can't add `@Component` to them)
- Cases where bean creation needs custom logic (e.g. reading a value, calling a builder, conditional setup)
- Grouping related configuration together explicitly (e.g. all datasource-related beans in one class)

```java
@Configuration
class DataSourceConfig {

    @Bean
    public DataSource dataSource() {
        return DataSourceBuilder.create()
            .url("jdbc:postgresql://localhost:5432/mydb")
            .username("admin")
            .password("secret")
            .build();
    }
}
```
### Key Annotations

#### @Configuration

Marks a class as a source of bean definitions for the Spring container. Internally, Spring enhances (proxies) the class so that calling one `@Bean` method from another returns the same shared instance rather than creating a new object each time.

```java
@Configuration
class AppConfig { }
```

#### @Bean

Marks a method whose return value should be registered as a bean in the container. The method name becomes the bean's default name unless overridden.

```java
@Bean
public Engine engine() {
    return new Engine();
}
```
#### @Description
The @Description text helps describe what the bean does — for clarity in tools or during debugging.
```java
@Bean
@Description("This is Engine")
public Engine engine() {
    return new Engine();
}
```

#### @Import

Pulls in bean definitions from another `@Configuration` class, allowing configuration to be split across multiple focused classes and combined where needed.

```java
@Configuration
@Import({ DataSourceConfig.class, SecurityConfig.class })
class AppConfig { }
```

#### @PropertySource

Loads properties from a specific file into Spring's `Environment`, making them available for `@Value` injection or `Environment.getProperty(...)` lookups.

```java
@Configuration
@PropertySource("classpath:custom.properties")
class AppConfig { }
```

#### @ComponentScan

Can also be placed on a `@Configuration` class to trigger scanning for annotated components, in addition to (or instead of) relying on `@SpringBootApplication`.

```java
@Configuration
@ComponentScan(basePackages = "com.example.myapp")
class AppConfig { }
```

#### @Profile

Restricts a `@Bean` (or an entire `@Configuration` class) to only be active when a specific Spring profile is enabled — commonly used to swap implementations between environments.

```java
@Configuration
@Profile("dev")
class DevDataSourceConfig {

    @Bean
    public DataSource dataSource() {
        // e.g. in-memory H2 for local development
    }
}
```

#### @Conditional / @ConditionalOnProperty

Registers a bean only if a given condition is met — this is the mechanism Spring Boot's own auto-configuration is built on. `@ConditionalOnProperty` is a common, ready-made condition based on a configuration property value.

```java
@Bean
@ConditionalOnProperty(name = "feature.new-search.enabled", havingValue = "true")
public SearchService newSearchService() {
    return new SearchService();
}
```

#### @DependsOn

Forces one bean to be created only after another bean has already been initialized, for cases where there's a startup-order dependency that isn't expressed through normal constructor injection.

```java
@Bean
@DependsOn("dataSource")
public DataMigrationRunner migrationRunner() {
    return new DataMigrationRunner();
}
```

#### @Primary and @Lazy in Java Config

Both work the same way as in annotation-based config, just applied to `@Bean` methods instead of classes.

```java
@Bean
@Primary
public Engine electricEngine() {
    return new ElectricEngine();
}
```

## Annotation Based Configuration

Beans are defined directly on the class itself using stereotype annotations, and Spring automatically detects and registers them by scanning the classpath. There's no separate file listing out bean definitions — the class declares itself as a bean.

```java
@Component
class Engine { }
```

### Enabling Component Scanning

Component scanning is what allows Spring to find annotated classes. In a Spring Boot app, this is enabled automatically by `@SpringBootApplication` (which includes `@ComponentScan`), scanning the package of the main class and everything below it.

```java
@SpringBootApplication
public class MyApplication {
    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}
```

If you need to scan additional packages outside the main class's package tree:

```java
@ComponentScan(basePackages = {"com.example.myapp", "com.example.shared"})
```

### Key Annotations

#### @Component

Marks a class as a Spring-managed bean. This is the generic, base annotation — `@Service`, `@Repository`, and `@Controller` are all specializations of it.
For `@Component` classes, the class name (lowercased, first letter only) becomes the bean name.
```java
@Component
class Engine { }
```

#### @Service

Marks a class that holds business/service logic. Functionally identical to `@Component`, but the name signals intent — this class belongs in the service layer.

```java
@Service
class UserService { }
```

#### @Repository

Marks a class in the data access layer. In addition to registering the bean, Spring automatically translates database-specific exceptions (like SQL exceptions) into Spring's unified `DataAccessException` hierarchy, so calling code doesn't need to handle vendor-specific exception types.

```java
@Repository
interface UserRepository extends JpaRepository<User, Long> { }
```

#### @Controller / @RestController

`@Controller` marks a class as a Spring MVC controller that returns view names (used for server-rendered pages). `@RestController` combines `@Controller` with `@ResponseBody`, meaning return values are written directly to the HTTP response body (typically as JSON) instead of resolving to a view — this is what's used for REST APIs.

```java
@RestController
class UserController { }
```

#### @Autowired

Tells Spring to inject a matching bean automatically. Can be used on constructors, setters, or fields. Constructor injection is preferred since it works with `final` fields and makes dependencies explicit.

```java
@Autowired
Car(Engine engine) {
    this.engine = engine;
}
```

#### @Qualifier

Used alongside `@Autowired` when more than one bean of the same type exists, to specify exactly which one to inject.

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

#### @Primary

An alternative to `@Qualifier` — marks one bean as the default choice when multiple candidates exist, so it doesn't need to be specified at every injection point.

```java
@Component
@Primary
class ElectricEngine implements Engine { }
```

#### @Value

Injects a value from a property file (`application.yml`/`application.properties`) or a literal expression directly into a field or constructor parameter.

```java
@Component
class MailService {
    @Value("${app.mail.from-address}")
    private String fromAddress;
}
```

#### @ComponentScan

Tells Spring which packages to scan for annotated classes. Included automatically by `@SpringBootApplication`, but can be added explicitly to scan additional packages.

```java
@ComponentScan(basePackages = {"com.example.myapp", "com.example.shared"})
```

#### @Scope

Controls how many instances of a bean Spring creates. Default is `singleton` (one shared instance); `prototype` creates a new instance every time the bean is requested.

```java
@Component
@Scope("prototype")
class ReportGenerator { }
```

#### @Lazy

By default, singleton beans are created eagerly at application startup. `@Lazy` defers creation of a bean until it's first requested — useful for beans that are expensive to create and not always needed.

```java
@Component
@Lazy
class HeavyResourceLoader { }
```

#### @PostConstruct / @PreDestroy

Mark methods to run right after a bean is created (dependencies already injected) or right before it's destroyed (on application shutdown).

```java
@Component
class DataSourceManager {

    @PostConstruct
    public void init() {
        // setup logic
    }

    @PreDestroy
    public void cleanup() {
        // cleanup logic
    }
}
```

### When to Use It

This is the default approach for application code you own — services, repositories, controllers, and components. It keeps configuration close to the code and requires the least boilerplate.

## Current Status

XML configuration is considered legacy. Modern Spring and Spring Boot projects use annotation-based configuration and Java Config almost exclusively. XML config is still supported for backward compatibility, and you may encounter it in:

- Older/legacy Spring applications
- Some enterprise systems that haven't migrated
- Specific configuration cases in older third-party libraries

## Related
- New projects should default to Annotation-Based Configuration for application code, and Java Config for anything requiring explicit setup.
- For beans on classes you own, prefer the annotation-based approach — see the Annotation-Based Configuration document.
- XML Config is the legacy alternative to this approach — see the XML Config document.
- Bean definitions for classes you don't own (third-party libraries) typically still require Java Config — see the Java Config document.
- The full list of stereotype annotations (`@Component`, `@Service`, `@Repository`, `@Controller`) is covered in the Spring Core / Framework Fundamentals document.