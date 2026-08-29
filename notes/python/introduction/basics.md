---
title: Python Basics
---

# Python Basics

## Comments in Python
Single Line Comments
Multi Line Comments
```python
#Single Line Comment
"""
Comments
Multi Line
"""

```

## Keywords in Python
To get the keywords of the python using IDLE shell
```bash
help('keywords')
```

False               class               from                or
None                continue            global              pass
True                def                 if                  raise
and                 del                 import              return
as                  elif                in                  try
assert              else                is                  while
async               except              lambda              with
await               finally             nonlocal            yield
break               for                 not    

or in code file use 
```python
import keyword
print(keyword.kwlist) # this will return a list of string

```

## Variable 
Name of a memory location 

```python
a = 10
b = 1.73
name = "Vikram"
isWorking = True
```

## Data Types
If we want to check the data type of any variable
```python
nameOfVariable = "name"
type(nameOfVariable) # str
```
### Number: int, float, complex

```python
a = 10
b = 1.73
c = 2+3j
```

### String: 

```python
singleQuote = 'string'
doubleQuote = "String"
multiLineUsingTripleSingleQuote = ''' Name: 
DOB:
Place:
'''
multiLineUsingTripleDoubleQuote = """Name: 
DOB:
Place:
"""

```

### List: []
```python
fruits = ["apple", "mango", "papaya", "watermelon", "pineapple"]
```
### Tuple: ()
```python
fruits= ("apple", "mango", "papaya", "watermelon", "pineapple")
```
### Set: `{}`
```python
fruits= {"apple", "mango", "papaya", "watermelon", "pineapple"}
```
### Dictionary: `{key:value,}`

```python
info= {name:"vikram", age:20}
```

### NoneType: None
### Boolean : True or False
```python
# These values are considered false: 0, 0.0, [], (), {}, None, "" in boolean expression only
```


## Identifiers
Programmer defined tokens, variable name, function name, class , package, etc...
1. Can be set of alphabets(A-Z, a-z, digits(0-9) and only one special characteer i.e underscore "_")
2. must not start with digit
3. must not be a keyword
4. Since python is case sensitive language, so uppercase and lowercase characters are distinct

## Naming Conventions

| Entity                      | Naming Style                  | Example             | Notes / Purpose                                               |
| --------------------------- | ----------------------------- | ------------------- | ------------------------------------------------------------- |
| **Package**                 | `lowercase`                   | `mypackage`         | Short, lowercase name; underscores are generally avoided      |
| **Module**                  | `lowercase` / `snake_case`    | `user_service.py`   | Python source file name                                       |
| **Class**                   | `PascalCase`                  | `UserService`       | Use CapWords for class names                                  |
| **Exception**               | `PascalCase` + `Error`        | `ValidationError`   | Exceptions are classes; use `Error` suffix when appropriate   |
| **Function**                | `snake_case`                  | `calculate_total()` | Use lowercase words separated by underscores                  |
| **Method**                  | `snake_case`                  | `get_user()`        | Same convention as functions                                  |
| **Variable**                | `snake_case`                  | `user_name`         | Use descriptive lowercase names                               |
| **Constant**                | `UPPER_SNAKE_CASE`            | `MAX_RETRIES`       | Constants are normally defined at module level                |
| **Parameter**               | `snake_case`                  | `user_id`           | Function and method parameters                                |
| **Instance Variable**       | `snake_case`                  | `self.user_name`    | Attributes belonging to an object                             |
| **Class Variable**          | `snake_case`                  | `default_timeout`   | Shared by instances of a class                                |
| **Private Member**          | `_single_leading_underscore`  | `_user_data`        | Indicates internal/non-public use                             |
| **Strongly Private Member** | `__double_leading_underscore` | `__password`        | Triggers name mangling; used to avoid subclass name conflicts |
| **Special Method**          | `__double_underscore__`       | `__init__()`        | Reserved for Python-defined special methods                   |
| **Type Variable**           | `PascalCase`                  | `T`, `UserType`     | Used for generic/type-related definitions                     |
| **Boolean Variable**        | `snake_case`                  | `is_active`         | Prefer descriptive names such as `is_`, `has_`, `can_`        |
| **Boolean Function/Method** | `snake_case`                  | `is_valid()`        | Name should clearly indicate a true/false result              |

