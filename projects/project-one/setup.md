---
title: Setup
---

# Setup

## Project using Docusauras

- A static site generator:  write ***Markdown/MDX***, it compiles to a fast **HTML**/**CSS**/**JS** site.
- Built on React, so we can drop React components right into our docs.
- Comes with docs, blog, and versioning built in — no plugins needed for the basics.

## Requirements

- Node.js 18+ installed (Check with node -v)

## Create our DevAtlas

- project_name = DevAtlas
- standard_template = classic

```bash
npx create-docusaurus@latest DevAtlas classic
```

## Run it locally

Run this newly created project. This opens http://localhost:3000

```bash
cd DevAtlas
npm start
```

## Commands

command need to know to re run again

```bash
npx create-docusaurus@latest DevAtlas classic // create a new project
cd DevAtlas // To move to directory to run the project
npm start // To start the project
npm run clear // To clear the current build to again fresh start
```