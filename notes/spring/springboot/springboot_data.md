---
title: Spring Boot Database
---

# Spring Boot Database

Spring Data is a part of the Spring Framework that simplifies database access in Java applications. It provides an easy and consistent way to interact with databases without writing boilerplate code.  
Why Spring Data?
Spring Data helps you to:
- Reduce boilerplate code for database operations
- Simplify CRUD (Create, Read, Update, Delete) operations
- Work seamlessly with Spring Boot

![Key Milestone in java's early history](../../../static/assets/spring/Spring-Data.png)

|Concept| What it is ?| Provides|
|-------|-------------|---------|
|JPA |Specification |Rules, annotations|
|Hibernate Implementation of JPA |Actual ORM behavior|
|Spring Data JPA | Abstraction on top of JPA | Repositories, less boilerplate|

Spring Data JPA uses -+ J PA -+ implemented by Hibernate


## JPA
JPA (Java Persistence API) is a specification (not an implementation) that defines a standard way to manage relational data in Java applications. Think of it as a contract or set of rules that describes how Java objects should be mapped to database tables.

## Object-Relational Mapping (ORM)
ORM is a tool that automatically converts Java objects into database rows and vice-versa, so you don't need to write SQL manually. It makes database interaction easier.  
In simple words: ORM is a translator between your Java objects and database tables.  
Java thinks in Objects: User, Order, Product (with properties and methods).  
Databases think in Tables: rows, lyypns, foreign keys, SQL.  
ORM is the bridge that automatically converts between these two different worlds!

## Hibernate 
Hibernate is a JPA implementation - the actual ORM (Object-Relational Mapping) framework that does the heavy lifting. It handles the actual database operations, SQL generation, caching, lazy loading, transacyon management at the ORM level. Sits between your Java objects and the database.

## Spring Data JPA
Spring Data JPA is an abstraction layer on top of JPA implementations (like Hibernate). It provides repository pattern, query derivation, pagination, and reduces boilerplate code. Sits on top of any JPA provider (Hibernate, EclipseLink, OpenJPA, etc.)
- Spring Data JPA is a subproject of Spring Data that focuses on JPA (Java Persistence API).
- It helps you interact with relational databases like MySQL, PostgreSQL, Oracle, and H2 without writing complex SQL queries.
- Spring Data JPA is a part Of Spring Data but specifically for JPA-based databases. It uses Hibernate as the default JPA provider to manage the database.

## Entity 
The class we are representing the schema of the database
### @Entity
Need to import from jakarta.persistence.*
What it does:
- Marking Class to represents a table in the database.
- Each instance of the entity is a row in the table.
### @Table
Need to import from jakarta.persistence.*
What it does:
-  Defines the table name (Optional when table name and class name is same).  eg. @Table(name="USERS")

### @Id
Define above the only above one field
Marks the primary key.

### @GeneratedValue
Allow to configure the primary key value strategy
@GeneratedValue(strategy=GenerationType.IDENTITY)

### @Column
Defines the column name (Optional when column name and field name is same)
@Column(name="email")

## Repository
What it does:
- Allows you to interact with the database without writing queries.
- Spring Data JPA provides support to perform CRUD operations wit out writing any code.
This is interface and can be injected into the service layer to trigger the DB related operations
If your repositories and entities are in the different package as @SpringBootApplication, then you should mention @EnableJpaRepositories, @EntityScan annotations along with the package details.

![Key Milestone in java's early history](../../../static/assets/spring/JPARepository.png)