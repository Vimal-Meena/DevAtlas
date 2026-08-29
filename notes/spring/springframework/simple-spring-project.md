---
title: Simple Spring Project
---

# Simple Spring Project

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Java Based Configuration Example

<Tabs>

<TabItem value="appmain" label="JavaConfigBasedMain.java">

```java title="JavaConfigBasedMain.java"
package com.programming.spring.javaconfigbased;

import com.programming.spring.javaconfigbased.beans.Student;
import com.programming.spring.javaconfigbased.config.AnotherAppConfig;
import com.programming.spring.javaconfigbased.config.AppConfig;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class JavaConfigBasedMain {
    public static void main(String[] args) {
        Student student = new Student();
        student.setId("21DEC021");
        student.setName("Tania Choudhary");
        student.setAge((byte)23);
        String string = student.toString();
        System.out.println(string); // Student{id='21DEC021', name='Tania Choudhary', age=23, grade='null', school=null}

        // Spring Container
        var context = new AnnotationConfigApplicationContext(AppConfig.class);
        // Bean Naming
//        Student  s1 = context.getBean(Student.class); // Error occur if more bean with similar object type: NoUniqueBeanDefinitionException

        Student s1 = (Student) context.getBean("student"); // we should use bean name i.e bean method name or we should @Primary or @ Qualifier
        System.out.println(s1);// Student{id='null', name='null', age=0, grade='null', school=null}

        // bean name and bean data type passing to avoid NoUniqueBeanDefinitionException
        Student  s2 = (Student)context.getBean("student2");
        System.out.println(s2);
        Student  s3 = context.getBean("student3", Student.class);
        System.out.println(s3);

        // add config here in main : var context = new AnnotationConfigApplicationContext(AppConfig.class, AnotherAppConfig.class);
        // second approach to mention @Import(AnotherAppConfig.class) above main config class
        Student  s4 = (Student)context.getBean("student4", Student.class); // NoSuchBeanDefinitionException as config file is not set
        System.out.println(s4);

        Student  s5 = (Student)context.getBean("student5", Student.class);
        System.out.println(s5);

    }
}

```

</TabItem>

<TabItem value="config" label="AppConfig.java">

```java  title="AppConfig.java"
package com.programming.spring.javaconfigbased.config;


import com.programming.spring.javaconfigbased.beans.School;
import com.programming.spring.javaconfigbased.beans.Student;
import org.springframework.context.annotation.*;

/*
Spring @Configuration annotation is part of the spring core framework.
Spring Configuration annotation indicates that the class has @Bean definition
methods and may be processed by the Spring container to generate bean definitions
and service requests for those beans at runtime.

@Import : Indicates one or more component classes to import — typically @Configuration classes.
 */
@Configuration
@Import(AnotherAppConfig.class)
public class AppConfig {
    /*
   @Bean annotation, which lets Spring know that it need to call this method when it
   initializes its context and adds the returned value of the context.
     */
    @Primary
    @Bean({"student","st"})
    public Student student() { // bean name: student
        return new Student();
    }

    @Bean(name = "student2")
    @Description("This bean method to create Student object for Dual ECE Students")
    public Student student2() {
        Student student = new Student();
        student.setId("21DEC"); // Dual ECE Degree
        return student;
    }

    @Bean(value = "student3")
    @Description("This bean method to create Student object for B.Tech. ECE Students")
    public Student student3() {
        Student student = new Student();
        student.setId("21BEC"); // Dual ECE Degree
        return student;
    }
    @Bean
    public School school() { // bean name : school
        return new School();
    }

}

```

</TabItem>

<TabItem value="anotherconfig" label="AnotherAppConfig.java">

```java title="AnotherAppConfig.java"
package com.programming.spring.javaconfigbased.config;

import com.programming.spring.javaconfigbased.beans.Student;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Description;

@Configuration
public class AnotherAppConfig {

    @Bean(name = "student4")
    @Description("This bean method to create Student object for Dual CSE Students")
    public Student student4() {
        Student student = new Student();
        student.setId("21DCS"); // Dual ECE Degree
        return student;
    }

    @Bean(value = "student5")
    @Description("This bean method to create Student object for B.Tech. CSE Students")
    public Student student5() {
        Student student = new Student();
        student.setId("21BCS"); // Dual ECE Degree
        return student;
    }
}

```

</TabItem>

<TabItem value="student" label="Student.java">

```java title="Student.java"
package com.programming.spring.javaconfigbased.beans;

public class Student {
    // Fields (Properties)
    private String id;
    private String name;
    private byte age;
    private String grade;
    private School school;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public byte getAge() {
        return age;
    }

    public void setAge(byte age) {
        this.age = age;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    public School getSchool() {
        return school;
    }

    public void setSchool(School school) {
        this.school = school;
    }

    @Override
    public String toString() {
        return "Student{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", age=" + age +
                ", grade='" + grade + '\'' +
                ", school=" + school +
                '}';
    }
}
```
</TabItem>


<TabItem value="school" label="School.java">

```java title="School.java"

package com.programming.spring.javaconfigbased.beans;

public class School {
    private String name;
    private String address;
    private int establishedYear;
    private int totalStudents;

}
```
</TabItem>

<TabItem value="pom" label="pom.xml">

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.Programming.Spring</groupId>
    <artifactId>SpringContextDemo</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>25</maven.compiler.source>
        <maven.compiler.target>25</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <!-- Source: https://mvnrepository.com/artifact/org.springframework/spring-context -->
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-context</artifactId>
            <version>7.0.8</version>
            <scope>compile</scope>
        </dependency>
    </dependencies>
</project>
```

</TabItem>

</Tabs>


## Annotation Based Configuration Example
<Tabs>

<TabItem value="pom" label="pom.xml">

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.Programming.Spring</groupId>
    <artifactId>SpringContextDemo</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>25</maven.compiler.source>
        <maven.compiler.target>25</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <!-- Source: https://mvnrepository.com/artifact/org.springframework/spring-context -->
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-context</artifactId>
            <version>7.0.8</version>
            <scope>compile</scope>
        </dependency>
    </dependencies>
</project>
```

</TabItem>

<TabItem value="config" label="AppConfig.java">

```java
@Configuration
public class AppConfig {

}
```

</TabItem>

</Tabs>