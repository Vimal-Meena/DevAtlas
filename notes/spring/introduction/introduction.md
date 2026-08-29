---
title: Introduction
---

# Introduction to Java
- Spring is a framework built on top of Java.
- Backend developers are the brains behind the application. You design APIs, handle data, secure the system.
- Java backend development — REST APIs, databases, security, caching, transactions 

## What is Spring?
- Spring is a popular Java Framework for building web applications.
- It helps developers write clean, modular, and testable code.
- Provide built-in features for handling databases, security, messaging, and more
## Why Spring?
- Makes Java development easier. Helps in reducing boilerplate code.
- Supports different types OF applications — web apps, microservices, cloud apps, etc.
- Provides dependency injection (helps in managing Object dependencies).
- Works well with other technologies (like Hibernate, Kafka, RabbitMQ)

```mermaid
flowchart TB
    A["Introduced in 2003, the Spring Framework is a comprehensive solution designed to simplify Java enterprise development.<br/><br/>It was created to tackle the challenges of building large-scale applications by offering a unified programming model and seamless integration with various technologies."]
```
### The Problem with Plain Java
1. Database Connection Management

Every single database operation requires this boilerplate code. IF you forget to close connections, you'll have memory leaks. You need to manage connection pools manually
```java
// You'd have to write code like this everywhere
Connection conn = null;
try {
    conn = DriverManager.getConnection (url, username, password);
    PreparedStatement stmt = conn. prepareStatement ( "SELECT * FROM products");
    ResultSet rs = stmt.executeQuery();
    // Process results.
} catch (SQLException e) {
    e. printStackTrace();
} finally {
    if (conn != null) conn.close(); // Don't forget to close
}
```

2. Object Creation and Dependencies (pseudo-code)
```java
class EmailService{
    public void sendEmail(){
        System.out.println("Sending email....");
    }
}
// UserService is tightly coupled with EmailService.
// to switch to a new Service, we need to edit and recompile UserService
// Testing is harder because UserService creates its own dependencies
class UserService{
    EmailService emailService = new EmailService();

    public void registeruser(){
        System.out.println("User registered successfully...");
        emailService.sendEmail() // Uses EmailService directly
    }
}
public class AppMain{
    public static void main(String args[]){
        UserService userService = new UserService();
        userService.registeruser();
    }
}
```

3. Configuration Management
```java
Properties props = new Properties();
FileInputStream fis = new FileInputStream("config.properties");
String dburl = props.getProperty("db.url");
```
4. Creating REST APIs
With Plain Java, you'd use `Servlets`

```java
public class ProductServlet extends HttpServlet{
    protected voiid doGet(HttpServletRequest request, HttpServletResponse response){
        // Manually parse parameters
        // Manually convert object to JSON
        // Manually set response headers
        // Handle exceptions manually
    }
}
// Then configure everything in web.xml, handle URL mapping, manage servlet lifecycle.
```

The Core Problems with Java alone
- Too much boilerplate code
- Manual object management
- Tight Coupling
- Configuration nightmare
- Reinventing the wheel

```bash

                                Java (JDK)
                                    │
                                    ▼
                            Spring Framework
                                    │
            ┌───────────────┬──────────────┬─────────────┐
            │               │              │             │
        Core Container      AOP         Data Access      Web
            │
            ▼
        spring-core
        spring-beans
        spring-context
        spring-expression
                                    │
                                    ▼
                                Spring Boot
                                    │
        ┌──────────┬────────────┬────────────┬──────────────┐
        │          │            │            │              │
        ▼          ▼            ▼            ▼              ▼
        Data     Security     Cloud      Batch        Integration
                                    │
                                    ▼
                    GraphQL • AI • Kafka • AMQP • Session
                                    │
                                    ▼
                        Docker • Kubernetes • Cloud
                        
```

```mermaid
flowchart TD

A["Spring Framework"]

A --> B["Core Container"]
A --> C["AOP"]
A --> D["Data Access"]
A --> E["Web"]
A --> F["Messaging"]
A --> G["Testing"]
A --> H["Security (Separate Project)"]

B --> I["spring-core"]
B --> J["spring-beans"]
B --> K["spring-context"]
B --> L["spring-expression"]

E --> M["spring-web"]
E --> N["spring-webmvc"]
E --> O["spring-webflux"]
```

```mermaid
flowchart LR

A["☕ Java"]

A --> B["🌱 Spring Framework"]

B --> C["Core Container"]

C --> C1["spring-core"]
C --> C2["spring-beans"]
C --> C3["spring-context"]
C --> C4["SpEL"]

B --> D["AOP"]

B --> E["Data"]

B --> F["Web"]

B --> G["Messaging"]

B --> H["Testing"]

B --> I["🚀 Spring Boot"]

I --> J["Spring Data"]

I --> K["Spring Security"]

I --> L["Spring Cloud"]

I --> M["Spring Batch"]

I --> N["Spring Integration"]

I --> O["Spring GraphQL"]

I --> P["Spring Session"]

I --> Q["Spring AI"]

I --> R["Spring Modulith"]
```