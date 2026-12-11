# Practice writing code for QA Projects

พื้นที่ฝึกเขียนโค้ดและ Test Automation สำหรับงาน QA ตั้งแต่พื้นฐาน Python/JavaScript ไปจนถึงชุดทดสอบ Web, API และ Mobile พร้อม CI บน GitHub Actions

ระบบที่ใช้เป็นเป้าหมายทดสอบหลักคือ [Sauce Demo](https://www.saucedemo.com) (เว็บ) และ [My Demo App](https://github.com/saucelabs/my-demo-app-android) (Android)

## สถานะ CI ล่าสุด

สถานะล่าสุดบน branch `main` ตรวจสอบจาก GitHub Actions เมื่อ 11 ธันวาคม 2026

| Workflow | สถานะ |
| --- | --- |
| [Playwright Tests](.github/workflows/playwright.yml) | [![Playwright Tests](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/playwright.yml/badge.svg)](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/playwright.yml) |
| [Robot Framework CI](.github/workflows/robot_ci.yml) | [![Robot Framework CI](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/robot_ci.yml/badge.svg)](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/robot_ci.yml) |
| [Cypress Tests](.github/workflows/cypress.yml) | [![Cypress Tests](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/cypress.yml/badge.svg)](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/cypress.yml) |
| [Mobile Android CI](.github/workflows/mobile.yml) | [![Mobile Android CI](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/mobile.yml/badge.svg)](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/mobile.yml) |
| [Maestro CI](.github/workflows/maestro-ci.yml) | [![Maestro CI](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/maestro-ci.yml/badge.svg)](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/maestro-ci.yml) |
| [k6 smoke](.github/workflows/k6-smoke.yml) | [![k6 smoke](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/k6-smoke.yml/badge.svg)](https://github.com/Yatichapat6510/Practice-for-QA_Automation-Projects./actions/workflows/k6-smoke.yml) |

## โครงสร้างโฟลเดอร์

| โฟลเดอร์ | เนื้อหา | รันใน CI |
| --- | --- | :---: |
| [`01_Python/`](01_Python/) | แบบฝึกหัด Python: function, OOP, exception, assignment | – |
| [`02_JavaScript/`](02_JavaScript/) | แบบฝึกหัด JavaScript: array, object, async/await, OOP, HTML/CSS เบื้องต้น และเว็บตัวอย่าง QA Test Tracker (ดู [README](02_JavaScript/README.md)) | – |
| [`03_HTML-Resources/`](03_HTML-Resources/) | หน้า HTML สรุป roadmap และเตรียมสัมภาษณ์งาน QA | – |
| [`04_Playwright/`](04_Playwright/) | Playwright (JavaScript) ชุดทดสอบหลักบน Sauce Demo + แบบฝึกหัด | ✅ |
| [`05_Robot-Framework/`](05_Robot-Framework/) | Robot Framework + SeleniumLibrary/RequestsLibrary ทดสอบ UI และ API | ✅ |
| [`06_Appium/`](06_Appium/) | Appium บน Android ด้วย pytest และ Robot Framework (Page Object Model) | ✅ |
| [`07_cypress/`](07_cypress/) | Cypress บน Sauce Demo | ✅ |
| [`07_Workshops/`](07_Workshops/) | เนื้อหา workshop (Playwright, Robot, Postman, JMeter, SQL) แต่ละชุดมี dependency ของตัวเอง | – |
| [`08_Selenium/`](08_Selenium/) | สคริปต์ Selenium (Python) | – |
| [`09_Logs-Output/`](09_Logs-Output/) | log และรายงานจากการรันที่เก็บไว้อ้างอิง | – |
| [`10_CICD Pipeline/`](10_CICD%20Pipeline/) | เนื้อหาและแบบฝึก CI/CD Pipeline | – |
| [`11_Exam-Interview-Prep/`](11_Exam-Interview-Prep/), [`12_Prepare for exams and interviews/`](12_Prepare%20for%20exams%20and%20interviews/) | แบบทดสอบจำลองสำหรับเตรียมสอบ/สัมภาษณ์ | – |
| [`13_Postman/`](13_Postman/) | Postman collection และสำเนาโปรเจกต์สำหรับ portfolio (ดู [README](13_Postman/README.md)) | – |
| [`14_Maestro/`](14_Maestro/) | Maestro flow (YAML) บน Android ใช้ test case ชุดเดียวกับ Appium | ✅ |
| [`15_k6/`](15_k6/) | k6 API/browser learning lab พร้อม mock server และ smoke test (ดู [README](15_k6/README.md)) | ✅ |

> `07_cypress/` และ `07_Workshops/` ใช้เลขนำหน้าซ้ำกัน ยังไม่ได้เปลี่ยนชื่อเพื่อไม่ให้ path ใน CI และเอกสารเสียหาย

README ของแต่ละโมดูลมีขั้นตอนติดตั้งและคำสั่งรันโดยละเอียด: [Playwright](04_Playwright/README.md) · [Robot Framework](05_Robot-Framework/README.md) · [Appium](06_Appium/README.md) · [Maestro](14_Maestro/README.md)

## รันชุดทดสอบในเครื่อง

สิ่งที่ต้องมี: Python 3.11+, Node.js 20+ และ Google Chrome

```powershell
# Playwright
cd 04_Playwright
npm ci
npx playwright install chrome
npm test

# Robot Framework
cd 05_Robot-Framework
pip install -r requirements.txt
robot -d results tests/

# Cypress
cd 07_cypress
npm ci
npx cypress run --browser chrome --spec "cypress/e2e/1-getting-started/**/*.cy.js"

# k6 smoke test
cd 15_k6
node tests/mock-server.js
# เปิด terminal ใหม่จากโฟลเดอร์ 15_k6 แล้วรัน:
k6 run -e BASE_URL=http://localhost:8080 -e VUS=1 -e DURATION=5s tests/01-smoke.js
```

ชุด Appium และ Maestro ต้องมี Android emulator/อุปกรณ์จริงและ Appium server ดูขั้นตอนใน [06_Appium/README.md](06_Appium/README.md) และ [14_Maestro/README.md](14_Maestro/README.md)

## CI (GitHub Actions)

Workflow อยู่ที่ [`.github/workflows/`](.github/workflows/)

| Workflow | ทริกเกอร์ | สิ่งที่รัน |
| --- | --- | --- |
| [`playwright.yml`](.github/workflows/playwright.yml) | เปลี่ยนไฟล์ใน `04_Playwright/` | `npm test` บน Chrome |
| [`robot_ci.yml`](.github/workflows/robot_ci.yml) | ทุก push / pull request | `robot tests/` ใน `05_Robot-Framework/` |
| [`cypress.yml`](.github/workflows/cypress.yml) | เปลี่ยนไฟล์ใน `07_cypress/` | สเปกใน `cypress/e2e/1-getting-started/` |
| [`mobile.yml`](.github/workflows/mobile.yml) | เปลี่ยนไฟล์ใน `06_Appium/` | pytest และ Robot บน Android emulator |
| [`maestro-ci.yml`](.github/workflows/maestro-ci.yml) | เปลี่ยนไฟล์ใน `14_Maestro/` | Maestro flow บน Android emulator (รันมือพร้อมระบุ tag ได้) |
| [`k6-smoke.yml`](.github/workflows/k6-smoke.yml) | เปลี่ยนไฟล์ใน `15_k6/` หรือรันเอง; push เข้า `main` และ PR | เปิด mock API แล้วรัน `tests/01-smoke.js` ด้วย k6 1 VU 5 วินาที |

หมายเหตุสำหรับชุด Robot Framework: เมื่อมีตัวแปร `CI` (GitHub Actions ตั้งให้อัตโนมัติ) keyword `Open Browser For Test` ใน [`resources/browser.robot`](05_Robot-Framework/resources/browser.robot) จะเปิด Chrome แบบ headless และ `--no-sandbox` เพื่อให้ทำงานบน runner ได้ ส่วนในเครื่องจะเปิดเบราว์เซอร์ตามปกติ

## ข้อควรรู้

- ชุดทดสอบเว็บเรียกเว็บภายนอก (Sauce Demo และ API สาธารณะ) ผลจึงขึ้นกับเครือข่ายและสถานะของเว็บนั้น
