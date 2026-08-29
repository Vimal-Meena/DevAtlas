---
title: Spring Web
---

# Spring Web

```mermaid
flowchart LR

Client["👤 Client Requests"]

subgraph APP["🌐 Backend Web Application"]
direction LR

subgraph Controller["@Controller"]
direction TB
ControllerContent["🎨 <b>Controller / Presentation Layer</b><br/><br/>
• Receives client requests<br/>
• Calls Service Layer<br/>
• Returns JSON / XML Response <br/>"]
end

subgraph Service["@Service"]
direction TB
ServiceContent["⚙️ <b>Service / Business Logic Layer</b><br/><br/>
• Implements business logic<br/> Validation & data transformation <br/>
• Calls Repository Layer<br/>
• Handles transaction management (@Transactional)<br/>"]
end

subgraph Repository["@Repository"]
direction TB
RepositoryContent["🗄️ <b>Repository / Data Access Layer</b><br/><br/>
• Handles data persistence (CRUD operations)<br/>
• Uses Spring Data JPA / JDBC<br/>
• Executes JPQL / Native SQL"]
end

Controller --> Service --> Repository

end

DB[(🛢️ Database)]

Client --> Controller
Repository --> DB

%% ───────────── Styles ─────────────

style Client fill:#FFF7A8,stroke:#D6B656,stroke-width:2px,color:#333

style APP fill:#F8FAFC,stroke:#64748B,stroke-width:2px,color:#334155

style Controller fill:#E8F5E9,stroke:#43A047,stroke-width:2px,color:#1B5E20
style Service fill:#E8F5E9,stroke:#43A047,stroke-width:2px,color:#1B5E20
style Repository fill:#E8F5E9,stroke:#43A047,stroke-width:2px,color:#1B5E20

style ControllerContent fill:#FFFFFF,stroke:#A5D6A7,stroke-width:1px,color:#263238
style ServiceContent fill:#FFFFFF,stroke:#A5D6A7,stroke-width:1px,color:#263238
style RepositoryContent fill:#FFFFFF,stroke:#A5D6A7,stroke-width:1px,color:#263238

style DB fill:#E3F2FD,stroke:#1976D2,stroke-width:2px,color:#0D47A1

linkStyle default stroke:#64748B,stroke-width:2px
```

Spring provides stereotype annotations, which are special annotations that automatically register Spring beans in the application context. These annotations help simplify bean creation and management.

The key stereotype annotations in Spring include:

```mermaid
flowchart TB
Component["@Component"]
Controller["@Controller"]
Service["@Service"]
Repository["@Repository"]
Controller<----Component

```

