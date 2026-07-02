# 🎭 Playwright API Automation Suite

A colorful and practical API test project built with Playwright for validating REST endpoints with modern automation practices.

## ✨ Highlights
- ✅ GET, POST, and PUT request examples
- ✅ API response assertions with Playwright
- ✅ HTML test reporting
- ✅ Ready-to-run test scripts

## 🧪 Covered Scenarios
- Fetch data from a public API
- Authenticate and create a booking token
- Create and update booking records

## 🚀 Quick Start

### Install dependencies
```bash
npm install
```

### Install Playwright browsers
```bash
npx playwright install
```

### Run tests
```bash
npm test
```

### Run a specific test file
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
HTML reports can be opened with:
```bash
npx playwright show-report
```

## 💡 Notes
This project uses the Restful Booker API for end-to-end API test demonstrations and can be expanded with PATCH, DELETE, and data-driven scenarios.
