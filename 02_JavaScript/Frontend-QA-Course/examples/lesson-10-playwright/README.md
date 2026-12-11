# Lesson 10: Playwright tests (ตัวอย่าง)

โปรเจกต์ Playwright เล็ก ๆ สำหรับบทที่ 10 มีเทสต์ 2 ชุด:

| ไฟล์ | ทดสอบอะไร | หมายเหตุ |
| --- | --- | --- |
| `tests/tracker.spec.js` | `Projects/QA-Test-Tracker` ของพี่นิว | ตัวอย่างเทสต์ที่ "ดี" ใช้เป็นต้นแบบ |
| `tests/flaky.spec.js` | `examples/lesson-10-flaky-demo.html` | **ตั้งใจเขียนให้ flaky** สำหรับแบบฝึกหัด |

## วิธีรัน

```bash
cd Frontend-QA-Course/examples/lesson-10-playwright
npm install
npx playwright install chromium
npm run test:tracker     # ควรผ่านทั้งหมด (desktop + mobile)
npm run test:flaky       # รันซ้ำ 20 รอบ จะเห็นเคสที่ผ่านบ้างพังบ้าง
npm run report           # เปิด HTML report
```

config จะสั่ง `python -m http.server 5500` ที่โฟลเดอร์ `02_JavaScript` ให้อัตโนมัติ
ถ้าเครื่องเรียก Python ด้วยคำสั่งอื่น ให้ตั้งตัวแปรก่อนรัน เช่น (Windows CMD):

```bat
set SERVE_CMD=py -m http.server 5500
npm run test:tracker
```

> ไม่ต้อง commit `node_modules/`, `test-results/`, `playwright-report/` (มี `.gitignore` ให้แล้ว)
