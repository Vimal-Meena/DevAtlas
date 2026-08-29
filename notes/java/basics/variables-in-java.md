---
title: Variables in Java
---

# Variables in Java

A **variable** is a named container used to store data that can be used and manipulated throughout a program. In Java, every variable must be **declared** with a data type before it can be used.

**Case Style:**  
camelCase(Java, JavaScript),  
PascalCase(C#, .NET),  
snake_case (Java, Python, Ruby),   
kebab-case(URLs, CSS)

## Declaring a Variable
Syntax
dataType variableName = value;

Example:
```java
int age = 25;
String name = "Alice";
boolean isActive = true;
```

- `dataType` — the type of value the variable can hold (`int`, `String`, `boolean`, etc.)
- `variableName` — the identifier used to refer to the value
- `value` — the initial value assigned (optional at declaration)

## Declaration vs Initialization

```java
int score;       // declaration only
score = 90;       // initialization (assigning a value later)

int total = 100;  // declaration + initialization in one line
```

## Rules for Naming Variables

- Must begin with a letter, `_`, or `$` (not a number)
- Cannot use Java **reserved keywords** (`class`, `int`, `public`, etc.)
- Case-sensitive — `age` and `Age` are different variables.
- Convention: use **camelCase** for variable names (e.g. `firstName`, `totalAmount`).
- variable name $ is valid but _ is not valid (From Java 9).
- true, false, null also not valid variable name.

```java
int _count = 1;      // valid
int $price = 100;    // valid
int 2ndValue = 5;    // invalid — cannot start with a number
```

## Types of Variables in Java

| Type                 | Description                                                                | Example                       |
|----------------------|----------------------------------------------------------------------------|-------------------------------|
| **Local variable**   | Declared inside a method, only accessible within it                        | `int x = 10;` inside `main()` |
| **Instance variable**| Declared inside a class, outside any method; belongs to an object          | `String name;` in a class     |
| **Static variable**  | Declared with `static` keyword ; shared across all objects of a class      | `static int count = 0;`       |

```java title="Student.java"
class Student {
    String name;              // instance variable
    static int totalStudents; // static variable

    void display() {
        int marks = 90;       // local variable
        System.out.println(name + ": " + marks);
    }
}
```

## Constants `final`

- Use the `final` keyword to create a variable whose value cannot be changed after assignment:
- Attempting to reassign a `final` variable causes a compile-time error.  
- Convention: constants are named in **UPPER_CASE**.

```java
final double PI = 3.14159;
```

## Type Inference with `var` (Java 10+)

Java can infer the type automatically using `var`, reducing boilerplate — the type is still fixed at compile time, just not written explicitly:
```java
var count = 10;        // inferred as int
var message = "Hello"; // inferred as String
```
---