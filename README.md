
# 🔌 Cypress API Testing

## 📌 About the Project

This repository contains API automation tests developed using Cypress and JavaScript.

The project focuses on testing REST API endpoints, validating HTTP responses, handling positive and negative scenarios, and verifying data consistency.

The tests cover CRUD operations, response headers, pagination, response time, and reusable custom commands.

## 🎯 Objectives

- Automate REST API test scenarios using Cypress.
- Validate HTTP status codes and response bodies.
- Test CRUD operations (GET, POST, PUT, PATCH, DELETE).
- Verify positive and negative API scenarios.
- Validate response headers, pagination, and response time.
- Manage test data using JSON fixtures.
- Create reusable custom commands.
- Integrate automated tests with GitHub Actions.

## 📚 Exercises

### 🔍 1. GET Requests — Retrieve Users

**Objective:** Validate API endpoints for retrieving user information.

**Test cases:**
- `TC-01` — Retrieve all users and validate response structure.
- `TC-02` — Retrieve a specific user by ID.
- `TC-03` — Validate the 404 response when a user does not exist.

**Key concepts:**
- HTTP GET method
- Status code validation
- Response body validation
- Data types and required fields
- Positive and negative scenarios

### ➕ 2. POST Requests — Create Users

**Objective:** Validate user creation and API input validation.

**Test cases:**
- `TC-04` — Create a user successfully.
- `TC-05` — Validate rejection of an invalid email.
- `TC-06` — Validate required field handling when `firstName` is missing.

**Key concepts:**
- HTTP POST method
- Request body and payload validation
- JSON fixtures
- HTTP status codes (201, 400, 422)
- Negative testing

### ✏️ 3. PUT Requests — Update Users

**Objective:** Validate complete user updates and error handling.

**Test cases:**
- `TC-07` — Update an existing user.
- `TC-08` — Validate the 404 response when updating a non-existent user.

**Key concepts:**
- HTTP PUT method
- Request payload validation
- Response data comparison
- Error handling

### 🔄 4. PATCH Requests — Partial User Updates

**Objective:** Validate partial updates and input validation.

**Test cases:**
- `TC-09` — Partially update an existing user.
- `TC-10` — Validate rejection of invalid data.

**Key concepts:**
- HTTP PATCH method
- Partial resource updates
- Data consistency
- Negative testing
- Response validation

### 🗑️ 5. DELETE Requests — Delete Users

**Objective:** Validate user deletion and error handling.

**Test cases:**
- `TC-11` — Delete an existing user.
- `TC-12` — Validate the 404 response when deleting a non-existent user.

**Key concepts:**
- HTTP DELETE method
- Status code validation (204, 404)
- Empty response body validation
- Negative scenarios

### 📋 6. API Response Headers

**Objective:** Verify that the API returns the expected response headers.

**Test case:**
- `TC-13` — Validate API response headers.

**Key concepts:**
- Content-Type validation
- Request ID validation
- HTTP response headers

### 📄 7. API Pagination

**Objective:** Verify that API pagination returns the expected data and metadata.

**Test case:**
- `TC-14` — Validate API pagination.

**Key concepts:**
- Query parameters
- Page and page size
- Total items and total pages
- Navigation metadata
- Response data count

### ⏱️ 8. API Response Time

**Objective:** Validate that API requests are completed within the expected response time.

**Test case:**
- `TC-15` — Validate API response time.

**Key concepts:**
- Response duration
- Server response time
- Performance assertions
- Response time threshold

### ♻️ 9. Custom Commands

**Objective:** Improve test reusability by creating custom Cypress commands.

**Test case:**
- `TC-16` — Retrieve users using a custom command.

**Key concepts:**
- `Cypress.Commands.add()`
- Reusable API requests
- Custom commands
- Test maintainability

## 🛠️ Technologies

- **Cypress 16.5.0** — API test automation
- **JavaScript** — Test scripting
- **Node.js & npm** — Runtime and package management
- **JSON Fixtures** — Test data management
- **Mochawesome** — Test reporting
- **Git & GitHub** — Version control
- **GitHub Actions** — Continuous Integration (CI)

## 📁 Project Structure

```text
cypress-api-testing/
│
├── .github/
│   └── workflows/
│       └── cypress-api-tests.yml
│
├── cypress/
│   ├── e2e/
│   │   └── api/
│   │       └── miniProject.cy.js
│   │
│   ├── fixtures/
│   │   └── user.json
│   │
│   ├── reports/
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## 📊 Test Reporting

This project uses **Mochawesome** to generate test execution reports.

The reporting workflow includes:

- Generate JSON test reports.
- Merge individual reports into a single file.
- Generate an HTML report.
- Upload reports as GitHub Actions artifacts.

The HTML report is generated at:

```text
cypress/reports/html/api-test-report.html
```

## ⚙️ CI/CD — GitHub Actions

The project includes a GitHub Actions workflow to automate API test execution.

The workflow is configured to run on pushes and pull requests targeting the `feature/add-minoProject` branch.

**Pipeline steps:**

1. Checkout repository.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Execute Cypress API tests.
5. Merge Mochawesome reports.
6. Generate an HTML test report.
7. Upload reports as workflow artifacts.

## 💡 Key Learnings

- Understanding REST API testing principles.
- Automating CRUD operations with Cypress.
- Validating HTTP status codes and response structures.
- Designing positive and negative test scenarios.
- Identifying API validation issues through testing.
- Working with JSON fixtures and reusable commands.
- Validating headers, pagination, and response time.
- Generating test reports with Mochawesome.
- Integrating API automation into GitHub Actions.

## 🚀 Next Steps

- Expand API test coverage.
- Improve test organization and reusability.
- Explore API schema validation.
- Implement BDD with Cucumber.
- Improve CI/CD reporting and test execution.
- Continue strengthening API automation practices.

## 📌 Project Status

🟠 **In Progress** 
— Part of my learning journey from Manual QA to QA Automation.

## 👩‍💻 Author

**Karen Gisela Valdez Betancourt**

QA Manual Engineer | QA Automation in Progress

*Learning by building, testing, and automating.*
