---
title: Rest API
---

# Rest API

REST (Representational State Transfer) is a way for applications to communicate over HTTP.  
A REST API:
- Allows clients (e.g., web, mobile apps) to interact with your application.
- Returns JSON or XML responses

Rest API HTTP Methods for different actions

            |HTTP Method|                Action                          |
            |-----------|------------------------------------------------|
            |GET        | Fetch data                                     |
            |POST       | Create new data                                |
            |PUT        |Full update (replaces the entire resource)      |
            |PATCH      |Partial update (modifies only specified fields) |
            |DELETE     |Remove data                                     |

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## HTTP Request: What a Client Sends
Every REST API call starts with an HTTP Request from a client (browser, app, or another service).  
`HTTP Request = HTTP Method + Path + Path Variables* + Req Params* + Headers* + Body*`   
[* optional]

Example: 
GET /api/customers/101 HTTP/ 1.1  
Host: example.com  
Authorization: Bearer abc123  
Content—Type: application/ json  

            |   Part         |                   Meaning                    |           Example              |
            |----------------|----------------------------------------------|--------------------------------|
            |HTTP Method     |Type of action                                | 'GET', 'POST', 'PUT', 'DELETE' |
            |Path / Endpoint |Identifies resource                           | '/api/customers/'              |
            |Path Variable   |Dynamic value in Path                         | (id) -9 /customers/101         |
            |Query Params    |Filters/modifiers                             | ?active=true&sortBy=name       |
            |Headers         |Metadata (auth, content type, language, etc.) | Authorization: Bearer token    |
            |Body (Payload)  |Data sent to server (for POST/PUT)            | JSON Object                    |

### @PathVariable:
Using @PathVariable to Accept Path Parameters
@PathVariable is used when parameters are part of the URL path. Example Request: GET api/dummy/users/123/posts/456
By default, @PathVariable is required. To make it optional, set required = false:
By default, the method parameter name should be same as Path Variable placeholder name. But you can customize it.


<Tabs>

<TabItem value="pathVariable" label="@PathVariable Long">

```java
@GetMapping({"/api/dummy/users/{userId}/posts/{postId}","/api/dummy/users/{userId}"})
public String searchUserPostWithMultiPathVariables (@PathVariable(name=userId) Long customerId, @PathVariable(required=false) Long postId){
    
}
```
</TabItem>

<TabItem value="multipathVariable" label="@PathVariable Map">

```java
@GetMapping({"/api/dummy/users/{userId}/posts/{postId}","/api/dummy/users/{userId}"})
public String searchUserPostWithMultiPathVariables( @PathVariable Map<String, String> pathVariablesMap){
    return "Fetched user with id: " + pathVariablesMap.get("userId") + " and address id: " + pathVariablesMap.get("addressId");

}
```
</TabItem>
</Tabs>

### @RequestParam
Use @RequestParam when parameters are sent as part of the URL.
By default, @RequestParam is required. If you do not pass the parameter, the server will return a 400 Bad Request error. To make it optional, set required = false.
You can provide a default value to avoid null when the parameter is missing.
By default, the method argument name is used as the parameter name, but you can customize it.
You can retrieve all request parameters dynamically using a Map.

### RequestHeader
Sometimes, we need to extract custom headers from the request.

### RequestEntity

### @RequestMapping
@RequestMapping is an annotation used in Spring Boot to map an HTTP request URL to a controller method or class. It tells Spring which URL should call which code.
By default, @RequestMapping allows all HTTP methods (GET/POST/PUT etc.) But you can specify method explicitly:
@RequestMapping (value="/movie", method=RequesMethod.GET)
RequestMapping is more flexible. It is best when,
• specifying multiple HTTP methods.
• specifying a parent path for all the REST API methods
<Tabs>
<TabItem value="RequestMapping" label="@RequestMapping">
</TabItem>
<TabItem value="GetMapping" label="@GetMapping">
</TabItem>
<TabItem value="PostMapping" label="@PostMapping">
</TabItem>
<TabItem value="PutMapping" label="@PutMapping">
</TabItem>
<TabItem value="PatchMapping" label="@PatchMapping">
</TabItem>
<TabItem value="DeleteMapping" label="@DeleteMapping">
</TabItem>
</Tabs>

## HTTP Response: What Server Sends Back
After processing, the server returns an HTTP Response containing the result.  
`HTTP Response = Status code + Headers* + Body*`  
[* optional]

Example:  
HTTP/ 1.1 200  OK  
Content—Type : application/ json  

```json
{
    "id": 101,
    "name": "Vikram",
    "age": 24
}
```

In Spring Boot, a REST API is created using @RestController annottation on controller class.
@RestController = @Controller + @ResponseBody

![Key Milestone in java's early history](../../../static/assets/spring/HTTPReqRes.png)

### ResponseEntity
Using ResponseEntity for Custom Responses
ResponseEntity allows customizing the HTTP status, headers, and response body.
class ResponseEntity extends HttpEntity

## Status Code:

- 400 Bad Request If the request is invalid
- 401 Unauthorized -4 When authentication is required but missing or incorrect.
- 403 Forbidden —+ When access is denied despite authentication.
- 404 Not Found -9 If the resource does not exist.
- 405 Method Not Allowed -9 If the HTTP method is not allowed on the resource.
- 500 Internal Server Error -4 For unexpected server errors.
- 503 Service Unavailable If the server is temporarily overloaded or down.