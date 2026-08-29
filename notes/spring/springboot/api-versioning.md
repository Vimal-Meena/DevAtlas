---
title: API Versioning
---

# API Versioning
When you build REST APIs, over time, you might need to make changes like:
- Adding new fields.
- Changing request/response formats.
- Modifying business logic.
- Deprecating old features.  
To Avoid breaking existing client, we use API Versioning

## URI Versioning (Path Versioning)
GET /api/v1/users  
GET /api/v2/users

## Request Parameter Versioning
GET /api/users?version=l  
GET /api/users?version=2
## Header Versioning
GET /api/users  
Headers :  
X-API-VERSION: 1
## Media Type Versioning (Content Negotiation)
GET /api/users  
Accept: application/vnd.myapp.v1+json  
MIME = Multipurpose Internet Mail Extensions  

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="URI" label="URI Versioning">

```java title="WebConfig.java"
package com.eazybytes.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    /**
     * Configure API versioning for the application. In order for versioning to
     * be enabled, you must configure at least one way to resolve the API
     * version from a request (e.g. via request header).
     *
     * @param configurer
     * @since 7.0
     */
    @Override
    public void configureApiVersioning(ApiVersionConfigurer configurer) {
        configurer.usePathSegment(2).addSupportedVersions("1.0","2.0","3.0");

    }
}
```

</TabItem>

<TabItem value="Request Parameter" label="Request Parameter Versioning">

```java title="WebConfig.java"
package com.eazybytes.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    /**
     * Configure API versioning for the application. In order for versioning to
     * be enabled, you must configure at least one way to resolve the API
     * version from a request (e.g. via request header).
     *
     * @param configurer
     * @since 7.0
     */
    @Override
    public void configureApiVersioning(ApiVersionConfigurer configurer) {
        configurer.useQueryParam("version").addSupportedVersions("1.0","2.0","3.0").setDefaultVersion("1.0");

    }
}
```

</TabItem>


<TabItem value="Header" label="Header Versioning">

```java title="WebConfig.java"
package com.eazybytes.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    /**
     * Configure API versioning for the application. In order for versioning to
     * be enabled, you must configure at least one way to resolve the API
     * version from a request (e.g. via request header).
     *
     * @param configurer
     * @since 7.0
     */
    @Override
    public void configureApiVersioning(ApiVersionConfigurer configurer) {
        configurer.useRequestHeader("X-API-VERSION").addSupportedVersions("1.0","2.0","3.0").setDefaultVersion("1.0");

    }
}
```

</TabItem>

<TabItem value="Media Type" label="Media Type Versioning">

```java title="WebConfig.java"
package com.eazybytes.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    /**
     * Configure API versioning for the application. In order for versioning to
     * be enabled, you must configure at least one way to resolve the API
     * version from a request (e.g. via request header).
     *
     * @param configurer
     * @since 7.0
     */
    @Override
    public void configureApiVersioning(ApiVersionConfigurer configurer) {
        configurer.useMediaTypeParameter(MediaType.parseMediaType("application/vnd.eazyapp+json"),"v")
                .addSupportedVersions("1.0","2.0","3.0").setDefaultVersion("1.0");

    }
}
```

</TabItem>

</Tabs>