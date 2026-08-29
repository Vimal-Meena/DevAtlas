---
title: Introduction to Java
---

# Introduction to Java

## What is Java?

- Java is a high-level, object-oriented programming language originally developed by **Sun Microsystems** (now owned by **Oracle**) and released in **1995**.
- Java is a **platform independent language** & it follows the principle " **"Write Once, Run Anywhere" (WORA)**. It means the same compiled Java code developed by developer can be executed in different machines of various OS like windows, Linux, Mac etc. Java achieved platform independence by utilizing a JVM that is specific to each platform.
- Java is both a compiled and an interpreted language

## Installation 
Download JDK provided by the different vendors:
Always prefer to use LTS Version so [Download Latest LTS version](https://aws.amazon.com/corretto/).

## Why Java?

Java code is compiled into an intermediate form called **bytecode**, which runs on the **Java Virtual Machine (JVM)**. This means the same compiled program can run on any device or operating system that has a JVM installed — Windows, macOS, Linux — without rewriting the code.

## Key Features

- **Platform Independent** — runs anywhere via the JVM
- **Object-Oriented** — organizes code around objects and classes
- **Simple and Familiar** — syntax is based on C/C++, easier to learn if you know either
- **Robust** — strong memory management, exception handling, and type checking
- **Secure** — runs in a controlled environment (JVM sandbox), no direct memory pointers
- **Multithreaded** — built-in support for concurrent programming
- **Automatic Memory Management** — garbage collection handles unused memory automatically

## what is jshell [From Java 9]

JShell is a Read-Evaluate-Print Loop (REPL), which evaluates declarations, statements, and expressions as they are entered and immediately shows the results. The Java Shell tool (JShell) is an interactive tool For learning the Java programming language and prototyping Java code. Since jshell don't need any IDEs or extra editors to execute simple java program. It's very useful For beginners in core java and experts to use it to learn and evaluate new Features and small test code
[Try JShell Online](https://www.tryjshell.org/)

To use JShell locally: 

```bash
jshell // run JShell locally
// shortcut Ctrl + L
/ex // /exit to exit from jshell
```

## Where Java Is Used

- Android app development
- Enterprise backend systems (banking, e-commerce)
- Web applications (Spring, Java EE)
- Big data tools (Hadoop, Kafka are built in Java)
- Desktop applications

--- 

## What is JDK, JRE, JVM ?
`JDK = JRE + DEV TOOLS`  
`JRE = JVM + LIBRARIES`  
  
*[From Java 9]* The JRE is no longer offered. Only the JDK is offered. This is to reduce the java installation size by removing duplicate files. If needed, Organizations or Developers can build their custom JRE using jlink option introduced in Java 9.

### Java Development Kit (JDK)
A collection of programs (tools and utilities), including the Java Runtime Environment(JRE), an interpreter/loader (Java), a compiler (javac), an archiver (jar), a documentation generator (Javadoc), and other tools needed in Java development.

```mermaid
flowchart TB
    subgraph JDK["JDK (Java Development Kit)"]
        direction TB
        subgraph JRE["JRE (Java Runtime Environment)"]
            direction TB
            JVM["JVM (Java Virtual Machine)"]
            LIB["Java Class Libraries<br/>(java.lang, java.util, etc.)"]
        end
        TOOLS["Development Tools<br/>(javac, javadoc, jdb, jar)"]
    end

    JVM --> LIB
```

### Java Compiler
A program that can read a text written in the Java programming language and translate it into bytecode that can be interpreted by the Java Virtual Machine (JVM) into binary code that is executable by a computer.

### Java Runtime Environment (JRE)

The Java Runtime Environment provides the minimum requirements for executing a Java application; it consists of the Java Virtual Machine (JVM), core classes and supporting files. Usually developers only need JDK & all other people install JRE alone.
### Java Virtual Machine (JVM)

A program that reads bytecode of the compiled Java program and interprets it into OS specific binary code that is executable by a computer.

## The Lifecycle of a Java Program

1. **Source Code** : Create a Java Source code file & write code with the help of class, methods etc. Save the file with ***".java"*** extension.
2. **Compile** : By using javac command, the source code will be compiled and validated for any syntax errors. With the help of JDK we can run javac command.
3. **Byte Code** : If the compilation Successful, a new file with ***".class"*** extension will be generated. it contains *bytecode*. The format of bytecode is always the same, regardless of what types of machine it was created on.
4. **Output Code** : **JVM** inisde a machine will read the byte code and translate the same into OS specific machine or executable ouput code. The JVM is an essential part of the Java platform, which includes the **JDK**, the **JRE**, and other tools and libraries.

```mermaid
flowchart LR
    A["MyClass.java<br/>(source code)"] -->|Compiler| B["MyClass.class<br/>(bytecode)"]

    B --> C["Windows JVM"]
    B --> D["Mac JVM"]
    B --> E["Linux JVM"]

    C --> F["Output on Windows"]
    D --> G["Output on Mac"]
    E --> H["Output on Linux"]

    subgraph Compilation["Compilation Stage"]
        A
        B
    end

    subgraph Interpretation["Interpretation Stage"]
        C
        D
        E
        F
        G
        H
    end
```

### Compilation Stage

Java source code undergoes a transformation into basic binary instructions. Nevertheless, while C or C++ source code is translated into native instructions tailored for a specific processor model, Java source code is compiled into a standardized format—comprising instructions intended for the virtual machine, commonly referred to as bytecode.

### Interpretation Stage

When you run a Java program, the JVM reads the bytecode instructions line by line and interprets them. The JVM's interpreter component translates each bytecode instruction into machine-specific code or actions, which are executed by the underlying hardware. This allows Java programs to be executed on different computer architectures without modification, as long as there is a JVM available for that platform.

### Dynamic or JIT Compiler

Java goes a step further to optimize performance. It incorporates a feature known as "dynamic" or "just-in-time" (JIT) compilation. With JIT compilation, the JVM can translate bytecode into native machine code on-the-fly as the program runs. JIT compilation is a significant performance enhancement. Instead of interpreting bytecode line by line, the JVM translates frequently executed portions of bytecode into native machine code. This native code can run much faster than interpreted bytecode because it's specific to the host system's architecture. This dynamic compilation happens at runtime, so only the parts of the code that are actively used get compiled to native code, reducing overhead.

---