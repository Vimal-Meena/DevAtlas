---
title: String
---

# String
- Strings can be created using string literals or by using the the `new` operator.
- String are immutable, meaning their valus cannot be changes once they are created.
- In Java, an empty string ("") and a null string (null) are not the same.
- An empty string is a valid instance of a String object that contains zero characters. It is essentially a string with a length of O.
- A null string means that the reference variable does not point to any object in the memory. It indicates the absence of a value or an uninitialized state.
- The **length()** method is a built-in method of the String class, and it is used to find the length or the number of characters in a given string.
- The immutability applies to the String object stored in memory, not the reference variable of the `String` type. If you intend to have a reference variable consistently point to the same String object in memory, you need to declare the reference variable aa `final`.

```java
String str = "hello";
int strLen = str.length();
String emptyStr = "";
String nullStr = null;
String escapeSeqStr = "\"Mahakaal\""; // output: "Mahakaal" - String with double quote
String unicodeStr = "\u004Dahakaal\u0021";// output: Mahakaal! - \u004D = M & \u0021 = !
```

- **String pool** is a special area of heap memory that stores a pool of unique string literals in Java.
- Spring pool in Java are used to save memory and improve performance by reusing existing string objects whenever possible.
- Direct access to the String pool is not possible, and there is no mechanism to remove String objects from the pool, except by restarting the application.

|             String using the literals            |            String using new operator                   |
|--------------------------------------------------|--------------------------------------------------------|
|        String str = "string literal"             |    String str = new String("string with new operator") |
| String will be stored inside a space String pool |    String will be stored inside heap memory.           |
| When you create a string literal in your Java code, the JVM checks if the string already exists in the string pool. If it does, then the existing string is returned from the pool instead of creating a new string object. This is called string interning |If we create a String object using the new operator, a new object will be created in memory every time, even if the string value is the same. |
| when we can compare 2 objects if they are equal then it will return true. | when we can compare 2 objects if they are equal then it will return false |

## charAt() method
To retrieve a character at a specific position within a String object, you can utilize the **charÄt()** method. The indexing begins at zero. It returns char.
If we try to fetch a character from the index position which is not available inside String value, then we will receive *StringlndexOutOßoundsException* due to which the program will be terminated.
```java
String description = "It return character a specific postion";
char charAt5 = description.charAt(5); // return 'e' 

```

## equals() method, equalsIgnoreCase() method, compareTo()
To check if two strings have the same content, you use the **equals()** method provided by the String class. It returns boolean.
To compare two strings and not care about whether the letters are uppercase or lowercase, you can use **equalsIgnoreCase()** method. It returns boolean.
To compare strings for sorting purposes based on Unicode values, you can use the **compareTo()** method of the String class. It returns an integer.
```java
String str1 = "hello";
String str2 = "Hello";
String str3 = "hello";
System.out.println(str1.equals(str2)); // print : false
System.out.println(str1.equals(str3)); // print: true
System.out.prtintln(str1.equalsIgnoreCase(str2)) // print : true 
int comparison1 = "java".compareTo("python"); // we will get -ve value i.e 6 because j comes before p
int comparison1 = "python".compareTo("java"); // we will get +ve value i.e 6 because p comes after j
```
## isEmpty() method
This method specifically checks if the length of the string is zero. It return boolean.
length() & equals() methods can also check the same.
- Using **length()**, we can get the length of the string and check if it's *zero*.
- Using **equals()** method compares the content of the string to an empty string. It's ***preferred*** because it gracefully handles cases where the string is null.

```java
String emptyStr = "";
boolean isEmpty = emptyStr.isEmpty(); // true
boolean isEmpty = emptyStr.length() == 0; // true
boolean isEmpty = "".equals(emptyStr) == 0; // true
boolean isNotnull = "".equals(null); // return false
```
## intern() method
String value created with the new operator can move to the string pool using the intern() method.
```java
String greet = new String("hello").intern();
```

## concat() method
A single String literal can be formed by combining multiple String literals. You can concatenate two or more strings using the + operator.
No other arithmetic operator can be applied to a String literal or an object.
We can cornbine two strings using method as well.

```java
String str1 = "Hello";
String str2 = "World";

String addingString = str1 + " " + str2; // + operator 
String concatString = str1.concat(" ").concat(str2); // concat method and take string argument
```

## toLowerCase() method & toUpperCase() method
To change the letters in a string to uppercase or lowercase in Java, you can use the **toUpperCase()** method for uppercase and **toLowerCase()** method for lowercase.
Strings in Java are unchangeable (immutable). This means that when you use toUpperCase() or toLowerCase() on a string, the original string doesn't change. Instead, Java creates a new string with the modified case, leaving the original string unchanged.
```java
String originalString = "Java";
String uppercaseString = originalString.toUpperCase() ; // contains "JAVA"
String lowercaseString = originalString.toLowerCase() ;// contains "java"
```

## valueOf() method
In Java, the String.valueOf() method is a static method belonging to the String class, and it is used to convert different types of data, such as primitive types or objects, to their string representations. The primary purpose of this method is to create a string representation of the given data. It return String.
Using as well, we can convert a given data into String. 

```java
int num = 4321;
double number = 6543.88;
String numStr = String.valueOf(num);
String numberStr = String.valueOf(num);
String message = "The num value is " + num ;
```

## Searching: indexOf(), contains(), startsWith(), endsWith(), matches()
1. **indexOf()** Method: The indexOf() method is used to find the index of the first occurrence of a specified substring within a string. If the substring is not found, it returns -l. 
2.  **contains()** Method: The contains() method checks whether a specific substring is present in the given string. It returns a boolean value.
3. **startsWith()** and endsWith() Methods: The startsWith() and endsWith() methods are used to check if a string starts or ends with a specified prefix or suffix. It returns a boolean value.
4. **matches()** Method: The matches() method can be used for more complex pattern matching using regular expressions. It returns a boolean value.

The methods mentioned above are case-sensitive.


```java
String originalstring = "Hello, World!" ;
int index = originalString.indexOf("World"); // return 8
boolean iscontain = originalString.contains("World"); // true
boolean isPresent = originalString.contains("@gmail.com"); // false
boolean startsWithHello = originalString.startsWith("Hello" ) ; // true
boolean endsWithWorld = originalString.endswith("!"); // true
boolean isMatched = originalString.matches(".*world.*"); // true
```
## Trimming of String : trim()
The **trim()** method in Java is used to get rid of any extra spaces or control characters at the beginning and end of a string. Specifically, it removes characters with Unicode values less than \u0020 (decimal 32).
It won't remove spaces or control characters if they are in the middle of the string.

```java
String str1 = "\n \t string\n ";
String str2 = " \t string! \t ";
String trimStr1 = str1.trim(); // trimStr1 = "string"
String trimStr2 = str2.trim(); // trimStr2 = "string" 
String resultStr1 = " \t  s t r i n g \n ".trim();// resultStr1 = "s t r i n g" 

```

## SubString : substring() method
In Java, the **substring()** method is used to extract a portion of a string. It allows you to create a new string that consists of a specific range of characters from the original string.
Negative indices or an endlndex less than the startlndex will result in an exception (*StringlndexOutOfBoundsException*).
The length of the resulting substring is equal to endlndex - startlndex.
*startIndex*: The index from which the substring begins (inclusive).
*endIndex*: The index where the substring ends (exclusive)
```java
int startIndex = 7;
int endIndex = 5
String originalstring = "Hello, World!" ;
String subString1 = originalString.substring(startIndex); // "World!" here endIndex = originalString.length();
String subString2 = originalString.substring(0, endIndex); // "Hello"
```

## Replacing: replace() method. replaceAll(), replaceFirst()
In Java, the **replace()** method is used to replace occurrences of a specific character or sequence of characters in a string with another character or sequence.
replace method is *case-sensitive*.
*oldChar*: The character or sequence of characters to be replaced.
*newChar*: The character or sequence of characters to replace the old ones.

The **replaceAll(String regex String replacement)** method uses a regular expression in regex to find matches.
The **replaceFirst(String regex, String replacement)** method works the same as the replaceAll() method, except that it replaces only the first match with given replacement.
```java
String originalString = "Hello, World!" ;
String replacedString1 = originalString.replace(oldChar,newChar); // if oldChar = 'o' & newChar = '*' then replacedString1 = "Hell*, W*rld!"
String replacedString2 = originalString.replace("World", "Universe"); // replacedString2 = "Hello Universe!"
String replacedString3 = originalString.replaceAll("a|e|i|o|u","*"); // replacedString3 = "H*ll*, W*rld!"
```
## Splitting : split()
In Java, the **split()** method is used to split a string into an array of substrings based on a specified delimiter.

```java
String fruits  = "apple,orange,banana,grape";
String fruitsArr[] = fruits.split(",");
```

## [From Java 8] Joining: String.join()
The String.joing() method was introduced in Java 8. It is designed to concatenate a list of strings with a specified delimiter.
If any element in the list is null, it will be treated as the string "null" in the resulting string.
String.join internally uses a StringBuilder for concatenation, making it efficient for joining multiple strings.

```java
// String result = String.join(delimiter, elements);
String result = String.join(" ", "Hello","World", "Java");

List<String> emptyList = Collections.emptyList() ;
String result = String. join("",emptyList);
```
## Formatter: String.format(), printf
The **String.format()** method in Java is a powerful tool for creating formatted strings. It allows you to construct strings with placeholders for various types of values and control the formatting of those values. 
The format string specifies how the arguments should be formatted. It can contain placeholders for the arguments, which are denoted by % followed by a format specifier.
The format string can contain placeholders, each denoted by a % character followed by a conversion specifier.
Here are some common conversion specifiers:
%s: String
%d: Integer
%f: Floating-point number
%c: Character
%b: Boolean
```java
// Syntax: String formattedString = String.format(format, arg1, arg2, arg3);
String message ="Hello, %s ! You have %d new messages.";
String name = "Vikram";
int numOfMessage = 4;
String formattedMessage = String.format(message, name, numOfMessage); // Hello, Vikram ! You have 4 new messages.
```
When using format() method, you can apply the padding/alignment like shown below. Here, %5d specifies that the integer should be padded with spaces to a width of 5.
You can use the argument index to reference arguments in a different order.
```java
int num = 20;
String paddedNumber = String.format("The number is %5d", number);// The number is     20
String name = "John";
int age = 25;
String formattedString = String.format ("My name is %2$s, I am %1$d years old, and I live in %3Ss.", age, name, "City");// my name is John, I am 25 years old, and I live in City
```
When you want to format a string and then print it using println, you can use the prinf method to achieve the desired formatting.


# StringBuilder
The class is designed for building and manipulating strings. It provides various methods for appending, inserting, replacing, and deleting characters in a string.
```java
StringBuilder sb = new StringBuilder("Hello");
sb.append(" World");
System.out.println(sb.toString());
```

## append
## insert
## delete
## replace
## reverse

# StringBuffer
- This class is similar to StringBuilder and provides the same functionality for manipulating strings.
- The only difference is that StrinBuffer is thread-safe, whreas StringBuilder is not.

# CharArrayWriter
This class allows you to write characters to a buffer and then convert them to string.

