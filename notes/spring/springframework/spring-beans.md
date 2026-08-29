---
title: Spring Beans
---

# Spring Beans

## What is a Bean?
A Spring **Bean** is any normal Java class that is instantiated and managed by the Spring IoC (Inversion of Control) container. 


There are two common ways to tell Spring that an object should become a bean:

### Using `@Component` (and its specializations)

The class declares itself as a bean, and Spring finds it automatically via component scanning .    
To ensure Spring scans and registers these annotated classes, you can use the `@ComponentScan` annotation over a configuration class.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="student" label="Student.java">

```java title="Student.java"
package com.programming.spring.example.beans;

@Component
public class Student {
    private String name;
}
```

</TabItem>

<TabItem value="appconfig" label="AppConfig.java">

```java title="AppConfig.java"

package com.programming.spring.example.config;

@ComponentScan(basePackages = {"package com.programming.spring.example.beans;"})
public class AppConfig {

}
```
</TabItem>

</Tabs>

### Using `@Bean` inside a `@Configuration` class

The bean is created explicitly by a method, useful for objects you don't own (third-party classes) or that need custom construction logic.
The `@Description` text helps describe what the bean does — for clarity in tools or during debugging.

<Tabs>
<TabItem value="student" label="Student.java">

```java title="Student.java"
package com.programming.spring.example.beans;

public class Student {
    private String name;
}
```

</TabItem>

<TabItem value="appconfig" label="AppConfig.java">

```java title="AppConfig.java"
package com.programming.spring.example.config;

public class AppConfig {
    /*
   @Bean annotation, which lets Spring know that it need to call this method when it
   initializes its context and adds the returned value of the context.
     */
    @Bean
    @Description("This bean method to create Student object")
    public Student student() { // bean name: student
        return new Student();
    }
}
```

</TabItem>

</Tabs>

Either way, once registered, the object is a bean — it lives in the `ApplicationContext`, can be injected into other beans, and is fully managed by the container (including its scope and lifecycle).  


### [Spring 7] Programmatic Bean Registration in Spring
Ben registration using the `BeanRegistrar` interface. This gives developers fine-grained control to register beans at runtime using if conditions, loops or environment checks - all in Java code
```java title="MyBeanRegister.java"
package com.programming.spring.app.config;


import com.programming.spring.app.beans.*;
import org.springframework.context.annotation.*;

/*
Spring @Configuration annotation is part of the spring core framework.
Spring Configuration annotation indicates that the class has @Bean definition
methods and may be processed by the Spring container to generate bean definitions
and service requests for those beans at runtime.

@Import : Indicates one or more component classes to import — typically @Configuration classes.
 */
@Configuration
@ComponentScan(basePackages = "package com.programming.spring.app.beans")
@Import({AppCongfigStudent.class, AppConfigTeacher.class, AppConfigSchool.class, MyBeanRegister.class})
public class AppConfig {

    @Bean
    public Teacher teacher(){
        return new Teacher();
    }
}

```

### Different Ways to Name a Bean
- Default name:  
    ✓ For `@Component`, lowercased class name.  
    ✓ For `@Bean` methods, the method name.
- Explicit name  
    ✓Passing a direct value,~*name*~ value to `@Component` sets the bean's name instead of relying on the default (lowercased class name).  
    ✓ Passing a direct value, name, value to `@Bean` sets the bean's name instead of relying on the default (method name).  
An explicit name always overrides the default bean-name.

- Multiple names/aliases only on `@Bean`  
    ✓ A bean can be given more than one name, so it can be referenced by any of them.  
    ✓ @Component **not** support multi name/aliases.

<Tabs>
    <TabItem value="defaultname" label="Default">
        <Tabs>
            <TabItem value="main" label="AppMain.java">

            ```java title="AppMain.java"
            package com.programming.spring.example;

            public class AppMain {
                public static void main(String[] args) {
                    var context = new AnnotationConfigApplicationContext(AppConfig.class);
                    School school = context.getBean(School.class);
                    System.out.println(school);
                    Student student = context.getBean(Student.class);
                    System.out.println(student);

                    context.close();
                }
            }
            ```
            </TabItem>
            <TabItem value="appconfig" label="AppConfig.java">

            ```java title="AppConfig.java"
            package com.programming.spring.example.config;

            @Configuration
            @ComponentScan(basePackages = {"package com.programming.spring.example.beans"})
            public class AppConfig {

                @Bean
                @Description("This bean method to create Student object")
                public Student student() { // deafult bean name: student
                    return new Student();
                }
            }
            ```

            </TabItem>

            <TabItem value="student" label="Student.java">

            ```java title="Student.java"
            package com.programming.spring.example.beans;

            public class Student {
                private String name;
            }

            ```

            </TabItem>

            <TabItem value="school" label="School.java">

            ```java title="School.java"
            package com.programming.spring.example.beans;

            @Component
            public class School { // default bean name: school
                private String name;
            }
            
            ```

            </TabItem>
        </Tabs>
    </TabItem>

    <TabItem value="explicit-name" label="explicit-name-using-name">
        <Tabs>
            <TabItem value="main" label="AppMain.java">

            ```java title="AppMain.java"
            package com.programming.spring.example;

            public class AppMain {
                public static void main(String[] args) {
                    var context = new AnnotationConfigApplicationContext(AppConfig.class);
                    School school = context.getBean("college",School.class); // bean name need to mention
                    System.out.println(school);
                    Student student = context.getBean("learner", Student.class); // bean name need to mention
                    System.out.println(student);

                    context.close();
                }
            }
            ```
            </TabItem>

            <TabItem value="appconfig" label="AppConfig.java">

            ```java title="AppConfig.java"

            package com.programming.spring.example.config;

            @Configuration
            public class AppConfig {

                @Bean(name="learner")
                @Description("This bean method to create Student object")
                public Student student() { // bean name: learner
                    return new Student();
                }
            }
            ```
            </TabItem>
                       <TabItem value="student" label="Student.java">

            ```java title="Student.java"

            package com.programming.spring.example.beans;

            public class Student {
                private String name;
            }

            ```
            </TabItem>
        </Tabs>
    </TabItem>
    <TabItem value="explicit-value" label="explicit-name-using-value">
        <Tabs>
            <TabItem value="main" label="AppMain.java">

            ```java title="AppMain.java"
            package com.programming.spring.example;

            public class AppMain {
                public static void main(String[] args) {
                    var context = new AnnotationConfigApplicationContext(AppConfig.class);
                    School school = context.getBean("college",School.class); // bean name need to mention
                    System.out.println(school);
                    Student student = context.getBean("learner", Student.class); // bean name need to mention
                    System.out.println(student);

                    context.close();
                }
            }
            ```
            </TabItem>

            <TabItem value="appconfig" label="AppConfig.java">

            ```java title="AppConfig.java"

            package com.programming.spring.example.config;

            @Configuration
            public class AppConfig {

                @Bean(value="learner")
                @Description("This bean method to create Student object")
                public Student student() { // bean name: learner
                    return new Student();
                }
            }
            ```
            </TabItem>
            <TabItem value="student" label="Student.java">

            ```java title="Student.java"

            package com.programming.spring.example.beans;

            public class Student {
                private String name;
            }

            ```
            </TabItem>
            <TabItem value="school" label="School.java">

            ```java title="School.java"

            package com.programming.spring.example.beans;


            @Component(value="college")
            public class School { // bean name: college
                private String name;
            }
            
            ```
            </TabItem>
        </Tabs>
    </TabItem>
    <TabItem value="explicit-multi-alises" label="explicit-name-using-mutli-alises-name">
        <Tabs>

            <TabItem value="main" label="AppMain.java">

            ```java title="AppMain.java"
            package com.programming.spring.example;

            public class AppMain {
                public static void main(String[] args) {
                    var context = new AnnotationConfigApplicationContext(AppConfig.class);
                    School school = context.getBean(School.class);
                    System.out.println(school);
                    Student student = context.getBean("learner", Student.class); 
                    System.out.println(student);

                    context.close();
                }
            }
            ```
            </TabItem>

            <TabItem value="appconfig" label="AppConfig.java">

            ```java title="AppConfig.java"

            package com.programming.spring.example.config;
            
            @Configuration
            public class AppConfig {

                @Bean({"learner","student"})
                @Description("This bean method to create Student object")
                public Student student() { // bean names: learner, student
                    return new Student();
                }
            }
            ```
            </TabItem>
            <TabItem value="student" label="Student.java">

            ```java title="Student.java"

            package com.programming.spring.example.beans;

            public class Student {
                private String name;
            }

            ```
            </TabItem>
        </Tabs>
    </TabItem>
</Tabs>

### [Error] NoUniqueBeanDefinitionException

When multiple beans of the same type are defined in the Spring context, and we attempt to retrieve a bean by type, Spring cannot determine which instance to provide. This ambiguity results in a `NoUniqueBeanDefinitionException`.

```java
// AppConfig.java
@Configuration
class AppConfig {

    @Bean("electricEngine")
    @Description("This is the electric engine.")
    public Engine engine1() { // bean name: "electricEngine"
        return new ElectricEngine();
    }

    @Bean("dieselEngine")
    @Description("This is the diesel engine.")
    public Engine engine2() { // bean name: "dieselEngine"
        return new DieselEngine();
    }

    @Bean
    public Car car() { // bean name: "car"
        return new Car();
    }
}
```

```java
// AppMain.java
class AppMain {
    public static void main(String[] args) {
        var context = new AnnotationConfigApplicationContext(AppConfig.class);

        // Error: NoUniqueBeanDefinitionException — 2 beans of type Engine exist
        Engine engine = context.getBean(Engine.class);
    }
}
```

Since both `engine1()` and `engine2()` return type `Engine`, asking the container for "the" `Engine` bean by type alone is ambiguous — Spring has no way to know whether you meant the electric or the diesel one.

### How to Resolve It

- Fetch the bean by its explicit name

Instead of resolving by type only, pass the bean's name along with its type.

```java
class AppMain {
    public static void main(String[] args) {
        var context = new AnnotationConfigApplicationContext(AppConfig.class);

        // Works — explicitly asking for the bean named "electricEngine"
        Engine electricEngine = context.getBean("electricEngine", Engine.class);
    }
}
```

- Mark one bean as `@Primary`

`@Primary` designates one bean as the default candidate whenever a type-based lookup or injection would otherwise be ambiguous.

```java
@Configuration
class AppConfig {

    @Bean("electricEngine")
    public Engine engine1() {
        return new ElectricEngine();
    }

    @Bean("dieselEngine")
    public Engine engine2() {
        return new DieselEngine();
    }

    @Primary
    @Bean({"defaultEngine"})
    public Engine engine() { // marked as the default Engine bean
        return new ElectricEngine();
    }
}
```

```java
class AppMain {
    public static void main(String[] args) {
        var context = new AnnotationConfigApplicationContext(AppConfig.class);

        // Works — Spring resolves to the @Primary bean automatically
        Engine engine = context.getBean(Engine.class);
    }
}
```

- Use `@Qualifier` at the injection point

When wiring the dependency into another bean (rather than fetching it manually from the context), `@Qualifier` specifies exactly which named bean to inject.

```java
@Component
class Car {
    private final Engine engine;

    Car(@Qualifier("electricEngine") Engine engine) {
        this.engine = engine;
    }
}
```

`@Primary` sets a container-wide default, while `@Qualifier` overrides that default at a specific injection point — the two are commonly used together: `@Primary` for the common case, `@Qualifier` wherever a different bean is specifically needed.

## Bean Scope
 
Scope controls how many instances of a bean the container creates and how they're shared. The most common scopes:
 
| Scope | Description |
|---|---|
| `singleton` (default) | One shared instance per Spring container |
| `prototype` | A new instance every time the bean is requested |
| `request` | One instance per HTTP request (web apps only) |
| `session` | One instance per HTTP session (web apps only) |
 
Scope is controlled with `@Scope`, and it applies the same way whether the bean is declared via `@Component` or `@Bean`.
 
**Scope with `@Component`**
 
```java
@Component
@Scope("prototype")
class ReportGenerator { }
```
 
Every time `ReportGenerator` is injected or fetched from the context, a new instance is created.
 
**Scope with `@Bean`**
 
```java
@Configuration
class AppConfig {
 
    @Bean
    @Scope("prototype")
    public ReportGenerator reportGenerator() {
        return new ReportGenerator();
    }
}
```
 
**Default (singleton) behavior — no `@Scope` needed**
 
```java
@Component
class Engine { } // singleton by default — same instance shared everywhere
 
@Configuration
class AppConfig {
 
    @Bean
    public Engine engine() { // also singleton by default
        return new Engine();
    }
}
```
 
```java
class AppMain {
    public static void main(String[] args) {
        var context = new AnnotationConfigApplicationContext(AppConfig.class);
 
        ReportGenerator r1 = context.getBean(ReportGenerator.class);
        ReportGenerator r2 = context.getBean(ReportGenerator.class);
        System.out.println(r1 == r2); // false — prototype scope creates a new instance each time
 
        Engine e1 = context.getBean(Engine.class);
        Engine e2 = context.getBean(Engine.class);
        System.out.println(e1 == e2); // true — singleton scope shares one instance
    }
}
```


## Bean Lifecycle Callbacks:

Beans go through a lifecycle managed by the container: creation → dependency injection → ready for use → destruction (on application shutdown).  
`@PostConstruct` and `@PreDestroy` let you hook into that lifecycle.

### @PostConstruct

- Marks a method to run automatically right after the bean is created and all its dependencies have been injected — used for initialization logic (opening a connection, validating configuration, warming up a cache).
- We can define initialization method directly in @Bean using initMethod, without `@PostConstruct`.**[Can not be used for @Component Bean]**
- A bean can implement *`InitializingBean`* instead of using `@PostConstruct`.

### @PreDestroy

- Marks a method to run automatically right before the bean is destroyed, typically during a graceful application shutdown(context.close()) — used for cleanup logic (closing connections, releasing resources, flushing buffers).
- We can define destruction method directly in @Bean using destroy, without `@PreDestroy`.**[Can not be used for @Component Bean]**
- A bean can implement *`DisposableBean`* instead of using `@PreDestroy`.

Note: `@PreDestroy` reliably fires for `singleton`-scoped beans (the default) when the container shuts down gracefully. For `prototype`-scoped beans, Spring does not manage the full lifecycle after creation, so `@PreDestroy` is not called automatically.

<Tabs>
    <TabItem value="@PostContruct & @PreDestroy" label="Jakarta annotation">
        <Tabs>
            <TabItem value="main" label="AppMain">

            ```java title="AppMain.java"    

            package com.programming.spring.example;

            import com.programming.spring.example.beans.School;
            import com.programming.spring.example.beans.Student;
            import com.programming.spring.example.config.AppConfig;
            import org.springframework.context.annotation.AnnotationConfigApplicationContext;

            public class AppMain {
                public static void main(String[] args) {
                    var context = new AnnotationConfigApplicationContext(AppConfig.class);

                    School school = context.getBean(School.class);
                    System.out.println(school);

                    Student student = context.getBean( Student.class);
                    System.out.println(student); // Student{id='null', name='null', age=0, grade='null', school=null}

                    context.close();
                }
            }

            ```
            </TabItem>

            <TabItem value="config" label="AppConfig.java">

            ```java

            package com.programming.spring.example.config;

            import org.springframework.context.annotation.ComponentScan;
            import org.springframework.context.annotation.Bean;
            import org.springframework.context.annotation.Configuration;

            @Configuration
            @ComponentScan(basePackages = {"package com.programming.spring.example.beans"})
            public class AppConfig {

                @Bean(initMethod = "initialize", destroyMethod = "destroy")
                public Student student(){
                    return new Student();
                }
            }

            ```
            </TabItem>

            <TabItem value="school" label="School.java">

            ```java title="School.java"   
            package com.programming.spring.example.beans;

            import jakarta.annotation.PostConstruct;
            import jakarta.annotation.PreDestroy;
            import org.springframework.stereotype.Component;

            @Component
            public class School {
                private String name;
                
                // It has been called after getBean from context
                @PostConstruct
                public void initialize(){
                    System.out.println("Initializing School");
                }

                // need to close context: context.close() then only triggering
                @PreDestroy
                public void destroy(){
                    System.out.println("Destroying School");
                }

            }
            ```
            </TabItem>
            <TabItem value="student" label="Student.java">

            ```java title="Student.java"
            package com.programming.spring.example.beans;

            import jakarta.annotation.PostConstruct;
            import jakarta.annotation.PreDestroy;

            public class Student{

                private String name;

                // This will be called after getting the bean from context all at once
                @PostConstruct
                public void init(){
                    System.out.println("Student init method");
                }

                // This will be called before bean getting destroyed when we call:  context.close();
                @PreDestroy
                public void destroy(){
                    System.out.println("Student destroy method");
                }
            }

            ```

            </TabItem>
        </Tabs>
    </TabItem>
    <TabItem value="InitializingBean & DisposableBean" label="implements interfaces">
                <Tabs>
            <TabItem value="main" label="AppMain">

            ```java title="AppMain.java"    

            package com.programming.spring.example;

            import com.programming.spring.example.beans.School;
            import com.programming.spring.example.beans.Student;
            import com.programming.spring.example.config.AppConfig;
            import org.springframework.context.annotation.AnnotationConfigApplicationContext;

            public class AppMain {
                public static void main(String[] args) {
                    var context = new AnnotationConfigApplicationContext(AppConfig.class);

                    School school = context.getBean(School.class);
                    System.out.println(school);

                    Student student = context.getBean( Student.class);
                    System.out.println(student); // Student{id='null', name='null', age=0, grade='null', school=null}

                    context.close();
                }
            }

            ```
            </TabItem>

            <TabItem value="config" label="AppConfig.java">

            ```java

            package com.programming.spring.example.config;

            import org.springframework.context.annotation.ComponentScan;
            import org.springframework.context.annotation.Bean;
            import org.springframework.context.annotation.Configuration;

            @Configuration
            @ComponentScan(basePackages = {"package com.programming.spring.example.beans"})
            public class AppConfig {

                @Bean(initMethod = "afterPropertiesSet", destroyMethod = "destroy")
                public Student student(){
                    return new Student();
                }
            }

            ```
            </TabItem>

            <TabItem value="school" label="School.java">

            ```java title="School.java"   
            package com.programming.spring.example.beans;

            import org.springframework.beans.factory.DisposableBean;
            import org.springframework.beans.factory.InitializingBean;

            @Component
            public class School implements InitializingBean, DisposableBean {

                private String name;

                @Override
                public void afterPropertiesSet() throws Exception {
                    this.name = "National Institute of Technology Hamirpur";
                }

                @Override
                public void destroy() throws Exception {
                    this.name = "";
                    System.out.println("School destroy method: " + this.name);
                }
            }
            ```
            </TabItem>
            <TabItem value="student" label="Student.java">

            ```java title="Student.java"
            package com.programming.spring.example.beans;

            import org.springframework.beans.factory.DisposableBean;
            import org.springframework.beans.factory.InitializingBean;

            public class Student implements InitializingBean, DisposableBean {

                private String name;

                @Override
                public void afterPropertiesSet() throws Exception {
                    this.name = "Tania Choudhary";
                }

                @Override
                public void destroy() throws Exception {
                    this.name = "";
                    System.out.println("Student destroy method: " + this.name);
                }
            }

            ```

            </TabItem>
        </Tabs>
    </TabItem>
</Tabs>



## Bean vs Component

| Aspect | Bean (`@Bean`) | Component (`@Component`) |
|---|---|---|
| Where it's declared | Inside a `@Configuration` class, on a method | Directly on the class itself |
| Discovery mechanism | Explicitly registered by calling the method | Auto-detected via component scanning |
| Best suited for | Third-party classes you don't own, or objects needing custom construction logic | Application classes you own (services, repositories, controllers) |
| Naming | Method name by default, or explicit name via `@Bean("name")` | Class name (lowercased) by default, or explicit name via `@Component("name")` |
| Specializations | None — `@Bean` is a single, general-purpose annotation | `@Service`, `@Repository`, `@Controller`, `@RestController` |
| Control over instantiation | Full control — you write the exact object creation code | Limited — Spring instantiates the class using its constructor |
| Typical use case | Configuring a `DataSource`, `RestTemplate`, or other library object | Marking your own `UserService`, `UserRepository`, `UserController` classes |

In practice, both end up as beans in the same `ApplicationContext` — the difference is only in *how* they get registered, not in how they behave once registered.