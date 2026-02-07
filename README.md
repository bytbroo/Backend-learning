# Node.js, npm & Express - Study Notes

A comprehensive guide to understanding Node.js fundamentals, package management with npm, and server creation using Express.

## Table of Contents
- [Node.js Basics](#nodejs-basics)
- [Packages (npm)](#packages-npm)
- [Servers and Express](#servers-and-express)

---

## Node.js Basics

### What is Node.js?
Node.js is a JavaScript runtime environment that allows JavaScript to run outside the browser using the V8 engine.

### What Can Node.js Do?
- Create servers
- Talk to databases
- Run scripts
- Power backend logic

### Running a Node.js Script

**Prerequisites:** Install Node.js from [nodejs.org](https://nodejs.org)

**Command:**
```bash
node app.js
```

**Note:** Output appears in the terminal, not the browser.

### Important Limitation
⚠️ Node.js does not include browser APIs like `window` or `document`

---

## Packages (npm)

### What is a Package?
A package is reusable JavaScript code written by another developer and published on [npmjs.com](https://www.npmjs.com).

### What is npm?
npm (Node Package Manager) is a store of JavaScript code where developers share reusable logic.

### Getting Started with Packages

**Initialize a project:**
```bash
npm init -y
```

**Install a package:**
```bash
npm install package-name
```

**Import a package in your code:**
```javascript
const express = require("express");
```

### Key Files Created

| File | Purpose |
|------|---------|
| `node_modules/` | Contains the actual package code |
| `package.json` | Tracks your project's dependency list and versions |
| `package-lock.json` | Tracks dependencies of your dependencies and ensures consistent installs |

---

## Servers and Express

### What is a Server?
A server is a program that listens for requests from clients (browsers, mobile apps) and sends back responses. It handles incoming HTTP requests on a network port.

### Why Do We Need Servers?
- Store data
- Authenticate users
- Connect frontend with database
- Apply business logic

### What is Express?
Express is a package that simplifies server creation, handling routing, and middleware - tasks that are often painful using plain Node.js.

### Creating a Server with Express

**Step-by-step guide:**

1. **Initialize the project**
```bash
npm init -y
```

2. **Install Express**
```bash
npm install express
```

3. **Create `index.js` and define routes**
```javascript
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

4. **Run the server**
```bash
node index.js
```

5. **Access in browser**
```
http://localhost:3000
```

### Key Components Explained

| Component | Description |
|-----------|-------------|
| `app.get` | Defines a route (endpoint) |
| `/` | The endpoint/path |
| `req` | Request object from the client |
| `res` | Response object to send back to client |
| `listen` | Starts the server on specified port |

---

## Quick Reference Commands

```bash
# Initialize a Node.js project
npm init -y

# Install a package
npm install package-name

# Run a Node.js file
node filename.js

# Install Express
npm install express
```

---

## Resources
- [Node.js Official Documentation](https://nodejs.org/docs)
- [npm Official Website](https://www.npmjs.com)
- [Express Documentation](https://expressjs.com)

---

**Note:** Remember to add `node_modules/` to your `.gitignore` file to avoid committing dependencies to your repository.
