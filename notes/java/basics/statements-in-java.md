---
title: Statements in Java
---

# Statements in Java

Statement denotes an operation. These statements are constructed using keyword, operators and expressions.
Depending on the actrion performed, statements in Java are broadly classified into three categories:
## 1. Declaration Statements:
A declaration statement is used to introduce a
new variable by specifying its data type and
name.
## 2. Expressions statements: 
Expressions statements comprises literals, variables,
operators, and method invocations. When an
expression is evaluated, it can result in the creation
of a variable, the derivation of a value, or no
tangible outcome.
## 3. Control flow statements
Control flow statements in Java enable actions based on conditions. They allow you to execute statements when a specific condition is met or repeat a set of statements for a specified number of times or as long as a particular condition holds true. These statements provide flexibility in managing the flow of your Java program based on varying conditions.
## Selection Statement using if-else or switch-case

### if, if-else, if-else if-else
- In Java, nested if-else if - else statements involve placing one if- else if - else statement inside another. This allows for more complex decision-making based on multiple conditions.
- The ternary operator in Java is a concise way to express conditional statements. It's often used as a shorthand for simple if-else statements, providing a more compact syntax.  
`dataType result = (condition) ? one liner code if condition is true : one liner code if condition is false ;`

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="if" label="if">

```java
if(condition){
    // code to be executed if condition is true
}
```
</TabItem>

<TabItem value="if-else" label="if-else">

```java
if(condition){
    // code to be executed if condition is true
} else{
    // code to be executed if condition is false
}
```
</TabItem>

<TabItem value="if-else if-else" label="if-else if-else">

```java
if(condition1){
    // code to be executed if condition1 is true
} elseif (condition2){
    // code to be executed if condition2 is true
} else{
    // code to be executed if condition1 and condition2 both are false
}
```
</TabItem>

</Tabs>
 
### switch-case
The expression value derived in a switch statement must be of type byte, short, char, int, enum, or String. The labels (label1, label2, etc.) within the switch statement are required to be compile-time constant expressions, and their values must fall within the range of the type of the switch value.
- The expression undergoes evaluation
- If the value of the expression corresponds to a case label, the corresponding statements will be executed
- If the value of the switch-value does not align with any case label, the statements under default label (if present) will be executed

- Technically, the last break is not required because flow falls out of the switch statement.
- [From Java 14] introduced a more concise form of the switch statement called switch expression. As you can see, it uses an arrow (->) and does not use a break statement, resulting in a less verbose syntax. 
- If several lines of code have to be executed in each case, you can just put braces ({}) around the block of code.
- If needed, we can use switch expression to return a value.
- The `yield` keyword facilitates the termination of a switch expression by providing a value that subsequently becomes the overall value of the switch expression.
<Tabs>

<TabItem value="Before Java 14" label="switch-case Before Java-14">

```java title="SwitchCaseDemo.java"
switch(expression){
    case label1:
        statements
        break;
    case label2:
        statements
        break;
    case label3:
        statements
        break;
    case label4:
        statements
        break;
    case label5:
        statements
        break;
    default:
        statements
        break;
}
```
</TabItem>

<TabItem value="From Java 14" label="switch-case From Java-14">

```java title="SwitchCaseDemo.java"
switch(expression){
    case label1-> statements;
    case label2-> statements;
    case label3-> statements;
    case label4-> statements;
    case label5-> result; // return the result if we want to return
    default-> statements;
}
```
</TabItem>
<TabItem value="Yield keyword" label="yield keyword in switch-case">

```java title="SwitchCaseDemo.java"
switch(expression){
    case label1-> {
        statements;
        yield result1;
    }
    case label2-> {
        statements;
        yield result2;
    }
    case label3-> {
        statements;
        yield result3;
    }
    case label4-> {
        statements;
        yield result4;
    }
    case label5-> {
        statements;
        yield result5;
    }
    default-> {
        statements;
        yield result0;
    }
}
```
</TabItem>
</Tabs>


## Iteration Statement using for, while, or do-while
### while
- In Java, a while statement is a control flow statement that allows you to repeatedly execute a block of code as long as a certain condition is true. 
- To make a while statement an infinite loop, you need to use the boolean literal true as the condition expression:
```java
while(condition){
    // code to be executed till the condition is true
}
```

### do-while
- In Java, the do-while loop is a control structure used to execute a block of code repeatedly until a specified condition is met.
- It is similar to the while loop, but the difference is that the do-while loop executes the code block at least once, regardless of whether the condition is true or false.
```java
do{
    // code to be executed till the condition is true 
    // but first time it will execute without checking condition
} while(condition)
```
### for
- In Java, the for loop is a control structure used to execute a block of code repeatedly for a fixed number of times.
- **initialization** statement is executed before the **loop starts** and is used to initialize the loop variable. We can declare one or more variables of the same type, or a list of expression statements separated by commas. 
- The **condition** statement is evaluated at the **beginning** of each iteration and is used to check whether the loop should continue.
- The **update** statement is executed at the **end of each iteration** and is used to update the loop variable.
- In a for-loop statement, each of the three components (initialization, condition, and update expression) is optional. It's essential to highlight that the fourth component, which is the statement, is mandatory. Consequently, if there is no specific statement to execute within the for-loop, it becomes necessary to use either an empty block statement or a semicolon in place of a statement. A semicolon functioning as a statement is referred to as an empty statement or null statement.  
***Java also have a more compact form of a for statement also known as "for each" statement & "enhanced for loop". It supports a simplified way to iterate over elements in an array or any object that implements the Iterable interface.***

```java
for(initialization; condition; update ){
    // code to be executed till the condition is true 
}

for(int i=0; i<=5;i++){
    System.out.println(i);
}
// nested for loop
for(int i=0,j=0; i<=5;i++){
    for(;j<10;j++){
        System.out.println(i+j);
    }
}
```

## Branching Statement using break, continue,, or return
Branching statements helps to jump the flow of execution from one part ofa program to another. These statements are mostly used inside the control statements and allow us to exit from a control statement when a certain condition meet.
### Exception-handling statement using throw, try-catch, or try-catch-finally