// @ts-check
const { defineConfig, devices } = require('@playwright/test');

// เซิร์ฟเวอร์ local ที่เสิร์ฟโฟลเดอร์ 02_JavaScript ทั้งก้อน
// (ES modules และ fetch ใช้กับ file:// ไม่ได้ จึงต้องเปิดผ่าน http)
// ถ้าเครื่องเรียก Python ด้วยคำสั่งอื่น ตั้งตัวแปร SERVE_CMD เช่น  set SERVE_CMD=py -m http.server 5500
const SERVE_CMD = process.env.SERVE_CMD || 'python -m http.server 5500';

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,                       // ตั้งใจไม่ retry: อยากเห็น flaky test ให้ชัด
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:5500',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: SERVE_CMD,
    cwd: '../../..',                // lesson-10-playwright -> examples -> Frontend-QA-Course -> 02_JavaScript
    url: 'http://localhost:5500/README.md',
    reuseExistingServer: true,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: /tracker\.spec\.js/ },
  ],
});
