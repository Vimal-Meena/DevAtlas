---
title: How to Execute Java Program
---

# How to Execute Java Program

1. Write code in a file with `.java` extension.
2. The **Java Compiler (`javac`)** compiles it into **bytecode** (`.class` file)
3. The **JVM** reads the bytecode and executes it on your machine

## Write Source Code & Run

Write First Java Program

- **public** : *access modifier* optional.
- **class** : keyword to indicate it is class.
- **MainApp** : name of the class [PascalCase]
- **static** : need to mention so that this method can be called without creating an object of the class.
- **void** : means this method doesn't return any value.
- **main** : method name [camelCase] this can not change for java program execution. 
- **String args[]** : Input arguments to main methods

Every java Statement should end with semicolon ( ; ).

```java title="MainApp.java"
// Write Java Source Code - Main.java
public class MainApp{
    public static void main(String args[]){
        // This a java Statement to print a given input of String. 
        System.out.println("Jai Mahakaal"); 
    }
}
```

Compiling & running a java program means telling the Java Virtual Machine (JVM) to "Load the class, then start executing its main() method.

[Before Java 11]: 
```bash
javac MainApp // compile
java MainApp // run 
```

[From java 11]
```bash
java Main.java // compilation and Execution of the one file only
```
[From java 22]
```bash
java Main.java // compilation and Execution of the multi-file source-code programs
```

## Compact Source Files and Instance Main Methods

The term instance main() method refers to a main method declared without the static keyword. Traditionally, main was defined as static so it could run without creating an object of its class. In this new approach, main is treated as an instance method, meaning it no longer requires the static modifier.
Different Variations of the main method allowed in the Compact Source file:
1. void main(){}
2. public void main() {}
3. static void main() {}
4. public static void main() {}
5. public void main(String args[]) {}
6. public static void main(String args[]) {}


When a class has both a main(String[] args) method and a no-argument main() method, the JVM launcher gives preference to the main(String[] args) method as the program's entry point.


## Use IDE (Integrated Development Environments)

IDEs (Integrated Development Environments) are software applications that provide developers with a comprehensive set of tools to write, test, and debug code in one place. Here are some reasons why IDEs like IntelliJ are essential for developers
- Increased Productivity
- Better code quality
- integration with tools and frameworks
- Collaboration

IDEs are: 
1. IntelliJ IDEA
2. Eclipse
3. visual Studio Code
4. NetBeans