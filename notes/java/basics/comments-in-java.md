---
title: Comments in Java
---

# Comments in Java
Comments in Java are used to add explanatory notes to the code. These notes are not executed by the compiler and are therefore not part of the program's functionality.

## Single Line Comments
Single-line comments start with two forward slashes ( // ) and continue to the end of the line. Anything after the slashes is considered a comment and is ignored by the compiler.

```java
// Single line comments
```

## Multi Line Comments
Multi-line comments starts with a forward slash immediately followed by an asterisk (/* ) and ends with an asterisk immediately followed by a forward slash ( */). Anything between these two characters is considered a comment and is ignored by the compiler. 

```java
/*
Multi Line Comments
line 1
line 2
:
:
:
line n
*/
```


## Javadoc Comments

Javadoc comments are a special type of comment used in Java programming language to document code. Javadoc comments\ start with  ( /** ) (two asterisks) and end with ( */ ) (an asterisk and a slash).
The JDK provides a javadoc command-line tool to extract the documentation comments from the source code and generate documentation in HTML format.
HTML elements like. can also be used in Javadoc comments.
The javadoc tool uses only those documentation comments to generate the HTML pages that appear just before the declaration of classes, nested classes, interface, enums, annotation, constructors, methods and fields.

|    Tag     |               Description                      |      Applicable to      |
|------------|------------------------------------------------|-------------------------|
|@since      | Conveys under which version the item was added | Variable                |
|@version    | Indicates Version number                       | Class                   |
|@author     | Author name                                    | Class                   |
|@see        | Related class name                             | Class, method, variable |
|@link       | Related URL                                    | Class, method, variable |
|@code       | Source code content                            | Class, method, variable |
|@param      |Method param name & description                 | Method                  |
|@deprecated | Marks an item obsolete                         | Class, method, variable |
|@return     | Details of the return value                    | Method                  |
|@exception  | Details of the exception                       | Method                  |

[java documentation](https://docs.oracle.com/en/java/): Click on "Java SE Technical Documentation" link.  
As of now the latest stable version is [JAVA 26](https://docs.oracle.com/en/java/javase/26/)  
[javadoc intelliJ](https://www.jetbrains.com/help/idea/javadocs.html): Generate Javadoc using IntelliJ