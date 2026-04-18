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
git clone https://github.com/<your-username>/REQRES_API-ts.git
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

## 🤖 CI/CD with GitHub Actions

Two workflows are included:

**`api-tests.yml`** — primary pipeline:
1. Checks out code
2. Sets up Node.js 18
3. Installs dependencies and Playwright
4. Runs all tests with `TEST_ENV=qa`
5. Uploads the HTML report as an artifact (retained 7 days)

**`playwright.yml`** — general Playwright pipeline (LTS Node, 30-day report retention).

Both trigger on push and pull requests to `main`.
