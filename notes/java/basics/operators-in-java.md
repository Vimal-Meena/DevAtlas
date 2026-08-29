---
title: Operators in Java
---

# Operators in Java

An **operator** is a special symbol that performs a specific operation on one, two, or three operands and returns a result. Java operators are grouped into eight categories.

## 1. Arithmetic Operators

Used to perform basic mathematical operations.

| Operator | Description | Example | Result (if `a=10, b=3`) |
|----------|-------------|---------|--------------------------|
| `+` | Addition | `a + b` | `13` |
| `-` | Subtraction | `a - b` | `7` |
| `*` | Multiplication | `a * b` | `30` |
| `/` | Division | `a / b` | `3` (integer division, decimal truncated) |
| `%` | Modulus (remainder) | `a % b` | `1` |

```java
int a = 10, b = 3;
System.out.println(a / b); // 3 (not 3.33 — integer division)
System.out.println(a % b); // 1
```
> **Note:** If either operand is `float`/`double`, `/` performs decimal division: `10.0 / 3` → `3.333...`

## 2. Unary Operators

Operate on a **single** operand.

| Operator | Description | Example |
|----------|-------------|---------|
| `+` | Unary plus (indicates positive value, rarely used) | `+a` |
| `-` | Unary minus (negates value) | `-a` |
| `++` | Increment (increases value by 1) | `a++` or `++a` |
| `--` | Decrement (decreases value by 1) | `a--` or `--a` |
| `!` | Logical NOT (inverts boolean) | `!isActive` |

```java
int x = 5;
System.out.println(x++); // 5 (post-increment: uses value, then increments)
System.out.println(x);   // 6
System.out.println(++x); // 7 (pre-increment: increments, then uses value)
```
> **Pre vs Post:** `++a` increments **before** the value is used; `a++` increments **after** the value is used. This distinction matters in expressions like `int y = a++ + ++a;`.

## 3. Assignment Operators

Assign a value to a variable, optionally combined with an operation.

| Operator | Description | Example | Equivalent to |
|----------|-------------|---------|----------------|
| `=` | Simple assignment | `a = 10` | — |
| `+=` | Add and assign | `a += 5` | `a = a + 5` |
| `-=` | Subtract and assign | `a -= 5` | `a = a - 5` |
| `*=` | Multiply and assign | `a *= 5` | `a = a * 5` |
| `/=` | Divide and assign | `a /= 5` | `a = a / 5` |
| `%=` | Modulus and assign | `a %= 5` | `a = a % 5` |

```java
int total = 100;
total += 50; // total ==> 150
total -= 20; // total ==> 130
```

## 4. Relational (Comparison) Operators

Compare two values and return a `boolean` result.

| Operator | Description | Example | Result (if `a=10, b=3`) |
|----------|-------------|---------|---------------------------|
| `==` | Equal to | `a == b` | `false` |
| `!=` | Not equal to | `a != b` | `true` |
| `>` | Greater than | `a > b` | `true` |
| `<` | Less than | `a < b` | `false` |
| `>=` | Greater than or equal to | `a >= b` | `true` |
| `<=` | Less than or equal to | `a <= b` | `false` |

```java
System.out.println(10 == 10.0); // true — numeric comparison, type is promoted
```

## 5. Logical Operators

Combine multiple boolean expressions.

| Operator | Description | Example | Notes |
|----------|-------------|---------|-------|
| `&&` | Logical AND | `a && b` | Short-circuits — skips right side if left is `false` |
| `\|\|` | Logical OR | `a \|\| b` | Short-circuits — skips right side if left is `true` |
| `!` | Logical NOT | `!a` | Inverts a boolean value |

```java
boolean isAdult = true, hasID = false;
System.out.println(isAdult && hasID); // false
System.out.println(isAdult || hasID); // true
System.out.println(!isAdult);         // false
```
> **Short-circuit behavior:** In `a() && b()`, if `a()` returns `false`, `b()` is **never called**. This is commonly used to safely guard against null checks:
> ```java
> if (obj != null && obj.isValid()) { ... } // safe — obj.isValid() only runs if obj isn't null
> ```

## 6. Bitwise & Shift Operators

Operate directly on the binary representation of integer values.

| Operator | Description | Example |
|----------|-------------|---------|
| `&` | Bitwise AND | `a & b` |
| `\|` | Bitwise OR | `a \| b` |
| `^` | Bitwise XOR | `a ^ b` |
| `~` | Bitwise complement (inverts all bits) | `~a` |
| `<<` | Left shift | `a << 2` |
| `>>` | Right shift (sign-preserving) | `a >> 2` |
| `>>>` | Unsigned right shift (fills with 0) | `a >>> 2` |

```java
int a = 5;   // binary: 0101
int b = 3;   // binary: 0011
System.out.println(a & b);  // 1  (0001)
System.out.println(a | b);  // 7  (0111)
System.out.println(a ^ b);  // 6  (0110)
System.out.println(a << 1); // 10 (1010) — shifts bits left, multiplies by 2
System.out.println(a >> 1); // 2  (0010) — shifts bits right, divides by 2
```

## 7. Ternary Operator

A shorthand for a simple `if-else`, using a single expression.

| Operator | Description | Example |
|----------|-------------|---------|
| `? :` | Conditional (ternary) | `condition ? valueIfTrue : valueIfFalse` |

```java
int age = 20;
String result = (age >= 18) ? "Adult" : "Minor";
System.out.println(result); // Adult
```
Equivalent `if-else`:
```java
String result;
if (age >= 18) {
    result = "Adult";
} else {
    result = "Minor";
}
```

## 8. `instanceof` Operator

Tests whether an object is an instance of a specific class or interface, returning a `boolean`.

| Operator | Description | Example |
|----------|-------------|---------|
| `instanceof` | Type check | `obj instanceof Integer` |

```java
Object obj = "Hello";
System.out.println(obj instanceof String);  // true
System.out.println(obj instanceof Integer); // false
```
Commonly used before casting, to avoid a `ClassCastException`:
```java
if (obj instanceof String) {
    String str = (String) obj; // safe cast
}
```

## Operator Precedence (Quick Reference)

When multiple operators appear in one expression, Java evaluates them in this order (highest to lowest priority):

| Priority | Operators |
|----------|-----------|
| 1 (highest) | `()` `[]` `.` |
| 2 | `++` `--` `!` `~` (unary) |
| 3 | `*` `/` `%` |
| 4 | `+` `-` |
| 5 | `<<` `>>` `>>>` |
| 6 | `<` `<=` `>` `>=` `instanceof` |
| 7 | `==` `!=` |
| 8 | `&` |
| 9 | `^` |
| 10 | `\|` |
| 11 | `&&` |
| 12 | `\|\|` |
| 13 | `? :` |
| 14 (lowest) | `=` `+=` `-=` `*=` `/=` `%=` |

```java
int result = 10 + 2 * 3; // 16, not 36 — multiplication happens before addition
```
> When unsure of precedence, use parentheses `()` to make evaluation order explicit and readable — it costs nothing and prevents bugs.

---

Next, we'll look at **control flow statements** (`if-else`, `switch`, loops) that make use of these operators.