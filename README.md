# Playwright API Hybrid Framework (TypeScript)

A starter API automation framework that combines:
- **Playwright API testing** using `APIRequestContext`.
- **POM-inspired service objects**: API endpoints and operations are encapsulated in reusable classes (`src/api/UsersApi.ts`). For API testing, this is commonly called a Service Object / API Client pattern rather than a browser Page Object.
- **Data-driven testing**: test cases are generated from rows in an Excel workbook.
- **Reusable fixtures**: the `usersApi` fixture injects the API service into tests.
- **Assertions and reporting**: Playwright `expect`, list reporter and HTML report.

## Prerequisites
- Node.js 20 or later recommended
- npm

## Setup
```bash
npm install
npx playwright install
```

## Excel test data
Create `test-data/api-test-data.xlsx` with a worksheet containing these headers:

| TestCase | UserId | ExpectedStatus | ExpectedName | Enabled |
|---|---:|---:|---|---|
| Valid user 1 | 1 | 200 | Leanne Graham | true |
| Valid user 2 | 2 | 200 | Ervin Howell | true |

The repository includes `test-data/api-test-data.csv` as a reference template. Convert it to `.xlsx` and save it as `api-test-data.xlsx`. You can create it in Excel or LibreOffice.

## Run
```bash
npm test
npm run typecheck
npm run report
```

Change the API base URL with the `API_BASE_URL` environment variable:
```bash
# PowerShell
$env:API_BASE_URL="https://your-api.example.com"
npm test
```

## Framework flow
1. Playwright starts a test and provides the `request` fixture.
2. `apiFixture.ts` creates `UsersApi` and injects it into the test.
3. `UsersApi` sends the API request using reusable methods.
4. `excelReader.ts` reads enabled rows from the Excel workbook.
5. Each enabled row creates a separate test; assertions validate status and response data.

## Project structure
```text
playwright-api-hybrid-framework/
├── src/
│   ├── api/UsersApi.ts
│   ├── config/apiConfig.ts
│   ├── fixtures/apiFixture.ts
│   └── utils/excelReader.ts
├── tests/
│   └── users/
│       ├── getUser.spec.ts
│       └── createUser.spec.ts
├── test-data/
│   ├── README.md
│   └── api-test-data.csv
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Interview explanation
"I have designed a hybrid API automation framework using Playwright with TypeScript. It combines a reusable service-object design, which is similar in principle to POM, with data-driven testing. I maintain endpoints and API methods in separate service classes, use Playwright fixtures for dependency injection, and read test data from Excel using the xlsx library. Each enabled Excel row generates an independent test. I validate status codes, response body fields and response structure, and use Playwright's HTML report to review execution results."

## Important
The sample uses JSONPlaceholder, a public demo API. It is suitable for learning the framework structure, not for production test data. Replace the base URL, endpoints, payloads and expected results with your application's API contract.
