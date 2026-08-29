---
title: Data Types in Java
---

# Data Types in Java

All values in Java are divided into two categories: **primitive types** and **reference types**.

## Primitive Data Types

Java supports **eight** built-in primitive data types: a boolean type, a character type, four integer types, and two floating-point types. These types differ in the number of bits used to store them, and therefore in the range of values they can represent.

| Type      | Default | Size                  | Range                 | Information                                         |
| --------- | ------- | --------------------- | --------------------- | --------------------------------------------------- |
| `boolean` | false   | 1 bit (JVM-dependent) | `true` or `false`     |                                                     |
| `char`    | \u0000  | 16 bits / 2 Bytes     | 0 to 65,535 (Unicode) | `\u0000` to `\uFFFF` — letters, symbols, etc.       |
| `byte`    | 0       | 8 bits / 1 Byte       | -128 to 127           | whole numbers                                       |
| `short`   | 0       | 16 bits / 2 Bytes     | -32,768 to 32,767     | whole numbers                                       |
| `int`     | 0       | 32 bits / 4 Bytes     | -2³¹ to 2³¹-1         | -2147483648 to 2147483647                           |
| `long`    | 0       | 64 bits / 8 Bytes     | -2⁶³ to 2⁶³-1         | -9223372036854775808 to 9223372036854775807         |
| `float`   | 0.0f    | 32 bits / 4 Bytes     | ~1.4E-45 to 3.4E+38   | ~6-7 significant decimal digits, single precision   |
| `double`  | 0.0d    | 64 bits / 8 Bytes     | ~4.9E-324 to 1.8E+308 | ~15-16 significant decimal digits, double precision |

### Key Points

- Integer types (`byte`, `short`, `int`, `long`) store whole numbers, with `int` being the default and most commonly used.
- Floating-point types (`float`, `double`) store decimal numbers; `double` is the default and offers more precision, so it's preferred unless memory is a concern.

- `long` values need an `L` suffix (e.g. `100000L`), and `float` values need an `f` suffix (e.g. `3.14f`), otherwise Java assumes `int` or `double` by default.


### Boolean Type in Java
- `boolean` can only hold `true` or `false` — used for conditions and flags.
- best practice to use variable name with prefix as `'is'`, `'has'`.
- We will not be able to print Variable 'isMajor' as only declaration done, initilization not.

```java title="Boolean"
boolean isValid = true;
boolean hasValue = false;
// here isMajor = false (declaration only), hasPassport = true (declaration + initialization)
boolean isMajor, hasPassport = true; 
```

### Character Type in Java

**Class:** `Character`
The Character class is the wrapper class for values of the primitive type char. An object of type Character contains a single field whose type is char.

**Common methods:** `isAlphabetic()`, `isDigit()`, `isLowerCase()`, `toLowerCase()`, `toUpperCase()`, `toString()`, `valueOf()`

- `char` stores a single 16-bit Unicode character, written in single quotes: `'A'`, `'1'`, `'$'`.
- do not write Too many characters in character literal.
- do not use double quote in the character it represent string.

- When two `char` values are used in an arithmetic expression (`+`), Java **promotes them to `int`** and adds their Unicode code values — it does not concatenate them as text. To concatenate as a string, wrap one operand in `""`:

```java title="Character"
char m = 'M';      // m ==> 'M'
char ch = 'md'; // Error: Too many characters in character literal.
char char1 = "a"; // Error: Required: char but Provided: String

char x;             // only declaration, default ==> '\u0000'
char num = '2';      // num ==> '2' (character, not the number 2)
char number = 2;     // number ==> '\u0002' (numeric code point, non-printable)
char pound = 163;    // pound ==> £ (pound symbol, Unicode 163)
char poundUni = '\u00A3'; // same as above, written as Unicode escape
char smile = '\u263A';    // ☺
char newLine = '\n'; 
char backslash = '\\';

char char1 = 'M';
char char2 = '5';
System.out.println(char1 + char2); // 130 — adds Unicode values: 'M' = 77, '5' = 53

System.out.println("" + char1 + char2); // "M5"
```
[unicode🔗](https://home.unicode.org/)
[unicode reference 🔗](https://en.wikipedia.org/wiki/List_of_Unicode_characters)
[emoji unicode reference 🔗](https://en.wikipedia.org/wiki/List_of_emojis)

### Integer Type in Java

#### byte

**Class:** `Byte`
The Byte class is the wrapper class for values of the primitive type byte. An object of type Byte contains a single field whose type is byte.

```java
byte ageOfPerson = 30; // ageOfPerson ==> 30
byte age = 128; // Error: incompatible types: possible lossy conversion from int to byte
// Byte.MIN_VALUE = -128, Byte.MAX_VALUE = 127

short totalStudents = 1234; // totalStudents ==> 1234
// Short.MIN_VALUE = -32768, Short.MAX_VALUE = 32767

int totalAudience = 43546; // totalAudience ==> 43546
// Integer.MIN_VALUE = -2147483648, Integer.MAX_VALUE = 2147483647

// long totalNumOfTrees = 2147483648; // Error: integer number too large (exceeds int range without L suffix)
long totalNumOfTrees = 2147483648L;
// Long.MIN_VALUE = -9223372036854775808, Long.MAX_VALUE = 9223372036854775807
```
#### short
#### int
#### long

### Floating-Point Types in Java

Java has two types for storing decimal (fractional) numbers: **`float`** (single precision) and **`double`** (double precision). They differ in size, precision, and default suffix requirements.

**Class:** `Float`, `Double`
**Common methods:** `isNaN()`, `isInfinite()`, `parseFloat()`, `parseDouble()`, `compare()`, `toString()`

#### float

- 32 bits / 4 bytes
- ~6-7 significant decimal digits of precision
- **Must** be suffixed with `f` or `F`, otherwise the literal is treated as a `double` and won't compile into a `float` variable

```java
float price = 99.99f;
// float wrongPrice = 99.99; // Error: incompatible types: possible lossy conversion from double to float
```

#### double

- 64 bits / 8 bytes
- ~15-16 significant decimal digits of precision
- Default type for any decimal literal in Java — the `d`/`D` suffix is optional

```java
double distance = 384400.0;   // valid, no suffix needed
double distance2 = 384400.0d;  // same thing, explicit suffix
```

#### float vs double — quick comparison

|                              | `float`                                               | `double`                                                |
| ---------------------------- | ----------------------------------------------------- | ------------------------------------------------------- |
| Size                         | 4 bytes                                               | 8 bytes                                                 |
| Precision                    | ~6-7 digits                                           | ~15-16 digits                                           |
| Suffix required              | Yes (`f`)                                             | No (`d` optional)                                       |
| Default for decimal literals | No                                                    | Yes                                                     |
| Use case                     | Memory-limited, less precision needed (e.g. graphics) | Default choice for most calculations (finance, science) |

#### Precision pitfalls

Floating-point types cannot represent all decimal values exactly (they use binary fractions internally), which causes small rounding errors:

```java
double result = 0.1 + 0.2;
System.out.println(result); // 0.30000000000000004, not 0.3
```

This is **not a Java bug** — it's how IEEE 754 floating-point arithmetic works in virtually every language. For exact decimal precision (e.g. money calculations), use `java.math.BigDecimal` instead of `float`/`double`.

#### Special float/double values

```java
double positiveInfinity = 1.0 / 0;    // Infinity
double negativeInfinity = -1.0 / 0;   // -Infinity
double notANumber = 0.0 / 0;          // NaN
System.out.println(Double.isNaN(notANumber)); // true
```


### Overflow and Underflow

```java
int overFlowNum = 2147483647 + 1;   // overFlowNum ==> -2147483648 (wraps around)
int underFlowNum = -2147483648 - 1; // underFlowNum ==> 2147483647 (wraps around)
```

Java integers don't throw an error on overflow/underflow — they silently **wrap around** to the opposite end of the range. This is a common source of subtle bugs, so watch for it in loops/counters that might exceed `int` limits.

## Reference Data Types

Reference types don't store the actual value directly — they store a **reference (memory address)** pointing to an object. These include:

- **Classes** — e.g. `String`, custom classes you define
- **Interfaces**
- **Arrays** — e.g. `int[]`, `String[]`
- **Enums**

```java
String name = "Java";      // reference type
int[] numbers = {1, 2, 3}; // array — also a reference type
```
