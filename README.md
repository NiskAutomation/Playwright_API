# � Playwright API Automation Suite

> A vibrant, modern API testing project powered by Playwright for fast and reliable REST API validation.

## ✨ What makes this project shine
- 🌟 GET, POST, and PUT API examples
- 🎯 Strong assertions for status codes and response data
- 📈 HTML reporting for test results
- ⚡ Ready-to-run scripts for quick execution

## 🧪 Covered Scenarios
- 🌐 Fetch data from a public API
- 🔐 Authenticate and generate a booking token
- 🛏️ Create and update booking records

## 🚀 Quick Start

### 1) Install dependencies
```bash
npm install
```

### 2) Install Playwright browsers
```bash
npx playwright install
```

### 3) Run all tests
```bash
npm test
```

### 4) Run a specific test file
```bash
npx playwright test tests/putpatchcall.spec.js
```

## 📁 Project Structure
```text
tests/
  getcall.spec.js
  postcall.spec.js
  putpatchcall.spec.js
playwright.config.js
README.md
```

## 📊 Reporting
Open the HTML report with:
```bash
npx playwright show-report
```

## 💡 Notes
This project uses the Restful Booker API for practical API automation demos and can be expanded with PATCH, DELETE, and data-driven tests.
