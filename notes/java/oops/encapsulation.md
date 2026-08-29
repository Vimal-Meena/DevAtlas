---
title: Encapsulation
---

# Encapsulation

In Object Oriented Programming, encapsulation generally refers to two concepts.
- Firstly, it involves grouping attributes(fields) and behaviors(methods) together within a single object (`Class`).
- Secondly, it involves the practice of hiding certain fields and methods from public access using access modifiers like `public`, `private`, `protected`, `default` etc.

## Class
- In Java, a `class` is a blueprint or a template for creating objects. It defines the attributes and methods that an Object will have.
- The instance variables are declared at the class level and are unique to each object created from the class. The methods are also declared at the class level, but they can be called by objects created from the class.
- **ClassName**: PascalCase
- Fields and methods are also known as members of the class. A class can have zero or more class members. A class (inner or nested class) inside another class is also allowed in Java.
```java title="Person.java"
//Syntax to define a class
// [modifier - optional] [class] [ClassName] {// body}
public class Person{
    //This is called body inside the curly braces of the class

    // 1. Fields (also known as variables, attributes)
    // 2. Constructors 
    // 3. Methods (also known as functions)
    // 4. initialization block
}

```

### Fields

- Fields represents *state of an object* .
- **fieldName**:- Best coding practice to use **camelCase**

#### Instance Variable vs Static (class)  Variable/ fields
|                           Instance Variables                                |                                    Static Variables                                     |
|-----------------------------------------------------------------------------|-----------------------------------------------------------------------------------------|
| Instance fields are associated with each instance of a class                |          Static fields are associated with the class                                    |
| Declaration Syntax: public int instanceFieldName;                           | Declaration Syntax:  public static int staticFieldName;// declared using the `static` keyword.|
| Initialized each time a new instance of class is created.                   | Initialized when the class is loaded and remain in memory until the class is unloaded or the program ends|
|Instance Fields are accessed by using the creating an instance of class.  Syntax: objectName.instanceFieldName = newValue | Static Field are accessed using the class name only.Syntax: ClasssName.staticFieldName = newValue |
|instance Variables are stored in the memory area known as the "Stack memory".| Static Variables are stored in the memory area known as the "Method Area" or "Class Area". |
#### key points of Static (class)  Variables/ fields
- Only one copy of a static variable exists, and it is shared by all objects of the class.
- Static variables are commonly used for shared data, constants, and class-level counters.
- Method area is a part of the JVM's memory and is shared by all threads. When a Java program is executed, the JVM loads the class into the memory, and the static variables of the class are initialized in the Method Area. The static variables remain in the memory until the program terminates.
- The JVM ensures that only one copy of the static variable exists in the memory, and all instances of the class refer to the same copy. It is worth noting that the size of the Method Area is limited, and if a program creates too many static variables or classes, it can cause an **OutOfMemoryError**
- In Java, a constant static variable is a static variable that has the `final` keyword and is used to store a constant value that will not change during the lifetime of the program. 
- These variable are typically declared with all capital letters and underscores to separate words(ex: NO_OF_EMPLOYEE).

```java
// [modifier] [data-type] [fieldName ] = [initial value]
// Instance Variable
public String name; // Initializaiton is done in production
private int age = 24;
private char gender = 'M';
// Static Variables
private static int NO_OF_FEMALEPERSON = 1000; // this can changed but to make a constant we should use final keyword
private static final int NO_OF_MALE_PERSON = 1000; // this can not be changed 
```

How to Access Variable from different class

```java
public class PersonMain{
    public static void main(String args[]){
        // To access instance variable we need to create object the class
        Person p = new Person();
        p.name = "Vikram"; // objectVariable.lnstanceFieldName
        // To access static variable, we can directly with className
        int num = Person.NO_OF_PERSON;

    }
}
```
### Methods
Methods represent *the behavior of an object*.
- Return type: It specifies the data type Of the value returned by the method. If the method does not `return` a value, its return type should be `void`.
- Method name: It is the name Of the method, which should be a meaningful and descriptive name that indicates the purpose Of the method [camelCase].
- Parameter list (optional): It is a list of input parameters passed to the method. Each parameter consists of a data type and a variable name, separated by a comma. If a method takes no parameters, an empty pair of parentheses is used.
- throws: The list of parameters may optionally be followed by a throws clause that declares the types of exceptions that the method may throw.
- Return statement (optional): It specifies the value to be returned by the method. The return statement is optional in void methods.

#### Instance method
- Instance method are associated with each instance of a class.
- They can be called only on instance of the class
- They can access both instance variables and methods, as well as static varibles and methods.
- Instance methods can be accessed by using the ObjectVariable.lnstanceMethodName().

#### Static method 
- In Java, a static method is a method that is associated with a class, rather than with an instance of the class.
- To declare a static method in Java, you use the `static` keyword in the method declaration.
- They cannot access instance variables or methods directly, and can only access static variables or methods.
- Static methods can be accessed by using the ClassName.StaticMethodName().

```java
/* [modifier] [return-type] [methodName ] (parametr-list) [throws - clause]{
    body of the method goes here
    [return-statement]
}
*/
public char getAge() {
    return age;
}
public void setAge(char gender) {
    this.age = age;
}
// static method
public static void personDetail(){
    System.out.printl( "Person{" + "name='" + name + '\'' + ", age=" + age + ", gender=" + gender + '}');
}
```

How to Method Variable from different class
```java
public class PersonMain{
    public static void main(String args[]){
        // To access instance method we need to create object the class
        Person p = new Person();
        p.setAge((byte)25); // objectVariable.lnstanceMethodName
        // To access static method, we can directly with className
        Person.personDetail;

    }
}
```
#### Parameter & Argument
A *parameter* is a variable that is used to store an argument that is passed to the method.
When you call a method, you provide one or more *arguments* that are passed to the method. An *argument* is a value that is passed to a method when it is called.

#### Method Signature
A method has a signature that serves to uniquely identify it within a specific context. This signature is composed of four integral elements:
- Name of the method
- Types of parameters
- Number of parameters
- Order of parameters
Modifiers, return types, parameter names, and the `throws` clause are not part of the signature of a method.
The signature of a method uniquely identifies the method within a class. It is not allowed to have more than one method in a class with the same signature.


The purpose of a `return` statement is to give control back to the method's caller, as implied by its name.
When a method doesn't produce a value (specified by a return type of void), inclusion of a return statement is optional. If, however, a method with a void return type does incorporate a return statement, the `return` keyword is directly succeeded by a semicolon, indicating the conclusion of the statement and affirming the absence of an expression: **return;**

#### Method Invocation

1. methodName(argument-list); // If the method is in the same class, we can simply invoke using the method name
2. Objectname.methodName(argument-list); // If the method is in another class, we can invoke the method using the object of the class and dot(.) operator
3. ClassName.methodName(argument-list); // If the method is in another class and it isa static method, we can invoke the method using the class
name and dot(.) operator

### Constructor
A constructor is a code block that is essential for creating an object, which is an instance of a class. Similar to a method, it will have a name and input parameters. However, it is distinct because it shares the same name as its corresponding class and does not return any value, not even void.
- If a class does not have any constructors defined explicitly, then Java automatically provides a **default** constructor with an empty body.  Default constructor is also called as **no-args** constructor.
- Constructor Name: The name of the constructor must match the **name of the class** it belongs to.
- If necessary, it is possible to declare any number Of constructors explicitly, each taking a different set Of parameters to set the initial state. This is known as **constructor overloading**.
- Parameter List: The constructor may take zero or more parameters, which are declared in a comma-separated list within the parentheses.
- throws: Optionally, the closing parenthesis may be followed by a throws clause, which in turn is followed by a comma-separated list of exceptions.
- Constructor Body: The constructor body is a block of code that is executed when the object is created using new operator. It may contain any valid Java code, including assigning values to instance variables, performing calculations, if statements, loops, and method calls etc.
- `this` keyword: In Java, "this" is a keyword that refers to the **current object instance**. It can be used to refer to the instance variables and methods of the current object.
- **Constructor chaining** is a technique used in object-oriented programming to invoke one constructor from another constructor in the same class.  
    When calling a constructor from another constructor in Java, three important rules must be followed,
    1. The call to another constructor must be the very first thing in the constructor.
    2. A constructor cannot call itself.
    3. Same constructor can't be called more than once.

```java
/*
[modifiers] <constructor—name>(<parameters-tist>) [throws-clause] {
Constructor body
Assign values to instance variables
Perform other initializing tasks
*/
// public Person(){
// this constructor will autogenerate if any other constructor not defined
// }

// Two constructor so it is called Constructor Overloading
public Person(){
    // Constructor Chaining
    this("Tania",(byte) 23, 'F');
    System.out.println("Object is created in Default Constructor");
}
public Person(String name, int age, char gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
}
```

### Initialization Block
- It is a block of code within a class that is executed each time an instance (object) of the class is created.
- The primary purpose of the Instance Initialization Block is to initialize instance variables of an object.
-  An instance initializer does nothave a name. Its code is simply placed inside an opening brace and a closing curly braces { }.
- Anonymous classes do not have constructors because they have no class name. Instead, they use an instance initializer to initialize objects. Instance initializers are not limited to anonymous classes—they can be used in any Java class for object initialization.
- An Instance Initialization Block (IIB) executes every time an object is created, regardless of which constructor is called. It is useful for placing common initialization logic in one place, avoiding code duplication across multiple constructors.

#### Instance Initialization block 
- Instance initializer blocks starts with { }
- Instance initializer executes during object instantiation
- It can refer both static & non-static variables
- It can use `this` keyword.
- It runs everytime there is a call to the constructor or when we try to create a object using new operator.
#### Static Initialization block 
- Static blocks starts with a keyword static followed by { }
- Static blocks executes during class loading.
- It can only refer static variables.
- It can not use this keyword as there are no object instances as part of static block.
- It executes only once during the life time of the program when the class loads into the memory.

```java
{
    this.gender = 'F';
}
// static initialization block
static{ // can access only the static variable and static method
    this.NO_OF_FEMALE_PERSON = 1200;
}
```
## Creating and Initializing Objects
Once you have defined a class, you can create an object of that class using the `new` keyword. The `new` keyword allocates memory for the object and returns a reference to it.
### new keyword
This creates a new object of the Person class and assigns it to the person variable. The `new` keyword calls the constructor of the `class` to initialize the object.
### The Dot Operator (.)
The dot operator (.) gives you access to an object's state and behavior (instance variables and methods).

```java
// PersonMain.java
public class PersonMain{
    public static void main(String args[]){
        Person person1 = new Person(); // default Constructor is called to create an object
        person1.name = "Vikram Chauhan";
        person1.age = 25;
        person1.gender = 'M';
        Person person2 = new Person();
        person2.setName("Tania Choudhary");
        person2.setAge((byte)23);
        person2.setGender('F');
        Person person3 = new Person("Vijay Singh", (byte)23, 'M'); // paramaterized Constructor will be called to create an object
    }
}

```

## Where does Java store classes, objects, variable, methods etc.

## Example to define a class

```java
public class Person {
    public String name;
    private byte age;
    private char gender;
    public Person() {
        
    }

    public Person(String name, byte age, char gender) {
        System.out.println("Creating Person object");
        this.name = name;
        System.out.println(name);
        this.age = age;
        System.out.println(age);
        this.gender = gender;
        System.out.println(gender);
        System.out.println("Object is getting created in overloaded Constructor");
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(byte age) {
        this.age = age;
    }

    public char getGender() {
        return gender;
    }

    public void setGender(char gender) {
        this.gender = gender;
    }

    @Override
    public String toString() {
        return "Person{" +
                "name='" + name + '\'' +
                ", age=" + age +
                ", gender=" + gender +
                '}';
    }
}
```