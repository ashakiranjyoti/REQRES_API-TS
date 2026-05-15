# 🌐 ReqRes API Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

A production-ready **API test automation framework** targeting the [ReqRes](https://reqres.in) REST API — built with **Playwright and TypeScript**, with multi-environment config support and GitHub Actions CI/CD.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Test Coverage](#-test-coverage)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Running Tests](#-running-tests)
- [Multi-Environment Support](#-multi-environment-support)
- [Test Reports](#-test-reports)
- [CI/CD with GitHub Actions](#-cicd-with-github-actions)

---

## 🚀 Overview

This framework provides full CRUD coverage of the ReqRes API with reusable, typed assertion helpers and a clean layer separation between the API client, test logic, and configuration. All environments (dev/qa) are selectable at runtime via a single env var.

---

## 📋 Test Coverage

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/users?page=2` | Paginated user list, invalid page negative test |
| `POST` | `/users` | Create user, missing field negative tests |
| `PUT` | `/users/{id}` | Update user, non-existing id, empty body |
| `DELETE` | `/users/{id}` | Delete user, invalid/non-existing id negative tests |

---

## 🗂️ Project Structure

```
REQRES_API-ts/
├── .github/
│   └── workflows/
│       ├── api-tests.yml          # Primary API test CI pipeline
│       └── playwright.yml         # General Playwright CI pipeline
├── api/
│   └── reqresClient.ts            # Typed API client wrapping all endpoints
├── config/
│   ├── types.ts                   # EnvConfig interface
│   ├── dev.config.ts              # Dev environment config
│   ├── qa.config.ts               # QA environment config
│   └── index.ts                   # Environment selector (reads TEST_ENV)
├── test-data/
│   ├── createUser.json            # POST payloads (valid + negative)
│   ├── updateUser.json            # PUT payloads (valid + empty)
│   └── negativeUser.json          # Invalid/non-existing IDs
├── tests/
│   ├── users.get.spec.ts          # GET /users tests
│   ├── users.post.spec.ts         # POST /users tests
│   ├── users.put.spec.ts          # PUT /users/{id} tests
│   └── users.delete.spec.ts       # DELETE /users/{id} tests
├── utils/
│   ├── assertions.ts              # Typed reusable assertion helpers
│   └── logger.ts                  # Consistent console logger
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript compiler config
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | API test runner & HTTP client |
| [TypeScript](https://www.typescriptlang.org/) | Typed JavaScript |
| [Node.js](https://nodejs.org/) | Runtime environment |
| [cross-env](https://github.com/kentcdodds/cross-env) | Cross-platform env vars |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ashakiranjyoti/REQRES_API-TS.git
cd REQRES_API-ts

# Install dependencies
npm install

# Install Playwright (API tests don't need browsers, but this sets up the runner)
npx playwright install --with-deps
```

---

## ▶️ Running Tests

```bash
# Run all tests (default: dev environment)
npm test

# Run against dev environment explicitly
npm run test:env:dev

# Run against QA environment
npm run test:env:qa

# Run a specific spec file
npx playwright test tests/users.get.spec.ts

# View the HTML report
npm run test:report
```

---

## 🌍 Multi-Environment Support

Set the `TEST_ENV` environment variable to switch between configs:

| Value | Config File | Base URL |
|-------|-------------|----------|
| `dev` (default) | `config/dev.config.ts` | `https://reqres.in/api` |
| `qa` | `config/qa.config.ts` | `https://reqres.in/api` |

The config is loaded in `config/index.ts` and passed to `playwright.config.ts` — no hardcoded URLs anywhere in the tests.

---

## 📊 Test Reports

After a test run, an HTML report is generated in `playwright-report/`:

```bash
npm run test:report
```

---

## 📊 Allure Reports

### Run locally

```bash
# Run tests (generates allure-results/)
npm test

# Generate and open the report
npx allure serve allure-results
```

### View on GitHub Pages

After every push to `main`, the Allure report is automatically published to:

```
https://ashakiranjyoti.github.io/demoblaze_playwright_ts/
```

The report includes:
- ✅ Pass / ❌ Fail breakdown per suite
- 📈 Trend history across runs
- 🔍 Per-test logs, steps, and screenshots on failure
- ⏱️ Duration timeline

---

## 🤖 CI/CD

Tests run automatically on every push and pull request to `main` via **GitHub Actions**.

The pipeline:
1. Checks out the code
2. Sets up Node.js (LTS)
3. Installs dependencies
4. Installs Playwright browsers
5. Runs all tests
6. Generates Allure report
7. Publishes report to GitHub Pages
8. Uploads HTML report as artifact (30-day retention)
