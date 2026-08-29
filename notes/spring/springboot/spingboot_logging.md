---
title: Spring Boot Logging
---
# Spring Boot Logging

logging.pattern.console is a Spring Boot property used to customize how logs appear in the console.
- Controls how log messages appear in the console output
- Defines the format, structure, and styling of log entries
- Part of Spring Boot's built-in logging configuration

```properties title="application.properties"
logging.pattern.console=${CONSOLE_LOG_PATTERN:%green(%d{HH:mm:ss.SSS}) %blue(%-5level) %red([%thread]) %yellow(%logger{15}) - %cyan(%msg%n)}
```

- Timestamp in green
- Log level (5 chars, left-aligned) in blue
- Thread name in red
- Logger name (max 15 chars) in yellow
- Actual log message in cyan
- New line character