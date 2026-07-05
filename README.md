<div align="center">

  <!-- 🎨 Colorful Banner Header -->
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=200&section=header&text=🎭%20Playwright%20API%20Automation&fontSize=45&fontColor=ffffff&animation=fadeIn&fontAlignY=35" alt="banner"/>

  <br/>

  <!-- 🛡️ Badges -->
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/REST%20API-FF6C37?style=for-the-badge&logo=postman&logoColor=white" alt="REST API"/>
  <img src="https://img.shields.io/badge/HTML%20Report-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML Report"/>

  <br/><br/>

  <!-- 📝 Subtitle -->
  <p>
    <b>✨ A vibrant, modern API testing suite powered by Playwright for fast and reliable REST API validation. ✨</b>
  </p>

  <!-- 🚀 Quick Links -->
  <a href="#-quick-start">🚀 Quick Start</a> •
  <a href="#-project-structure">📁 Project Structure</a> •
  <a href="#-reporting">📊 Reporting</a>

</div>

---

## 🌟 What makes this project shine
- 🌐 GET, POST, PUT, and DELETE API examples
- 🎯 Strong assertions for status codes and response data
- 📈 HTML reporting for test results
- ⚡ Ready-to-run scripts for quick execution

## 🧪 Covered Scenarios
- 🌍 Fetch data from a public API
- 🔐 Authenticate and generate a booking token
- 🛏️ Create, update, and delete booking records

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

## 📁 Project Hierarchy

```text
Playwright_API/
│
├── 📂 tests/                          # Test suite directory
│   ├── 📄 getcall.spec.js             # GET API tests — fetch and validate public API data
│   ├── 📄 postcall.spec.js            # POST API tests — authentication & create bookings
│   ├── 📄 putpatchcall.spec.js        # PUT API tests — update existing booking records
│   ├── 📄 deletecall.spec.js          # DELETE API tests — remove booking records
│   └── 📄 monitorapi.spec.js          # API Health Monitoring — response time & status checks
│
├── 📄 playwright.config.js            # Playwright configuration (browsers, reporters, timeouts)
├── 📄 package.json                   # Project dependencies & npm scripts
├── 📄 package-lock.json              # Locked dependency versions
├── 📄 README.md                      # Project documentation (this file)
└── 📄 .gitignore                     # Git ignore rules
```

## 📊 Reporting
Open the HTML report with:
```bash
npx playwright show-report
```

## 💡 Notes
This project uses the Restful Booker API for practical API automation demos and includes GET, POST, PUT, and DELETE operations with strong assertions. It can be expanded with PATCH and data-driven tests.

---

<div align="center">
  <p>Made with ❤️ and ☕ using Playwright</p>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=100&section=footer" alt="footer"/>
</div>
