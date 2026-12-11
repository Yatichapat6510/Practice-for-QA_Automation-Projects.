// ⚠ ไฟล์นี้ "ตั้งใจเขียนให้ flaky" สำหรับแบบฝึกหัดบทที่ 10
// หน้าเว็บ (lesson-10-flaky-demo.html) ทำงานถูกต้อง ปัญหาอยู่ที่วิธีเขียนเทสต์
// รันด้วย:  npm run test:flaky   (รันซ้ำ 20 รอบ แล้วดูว่าเคสไหนผ่านบ้างพังบ้าง)
// โจทย์: แก้ทั้ง 4 เทสต์ให้ผ่าน 20/20 รอบ โดย "ห้ามแก้หน้าเว็บ" และห้ามใช้ waitForTimeout / retries
const { test, expect } = require('@playwright/test');

const PAGE = '/Frontend-QA-Course/examples/lesson-10-flaky-demo.html';

test('T1: โหลดแล้วได้ 5 คำสั่งซื้อ', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByTestId('load-orders').click();
  await page.waitForTimeout(800);
  expect(await page.getByTestId('order-row').count()).toBe(5);
});

test('T2: ยอดรวมถูกต้อง', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByTestId('load-orders').click();
  await page.getByTestId('order-row').first().waitFor();
  expect(await page.getByTestId('total').innerText()).toBe('฿7,110');
});

test('T3: คำสั่งซื้อ ORD-1001 เป็นของ Aom', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByTestId('load-orders').click();
  await expect(page.getByTestId('order-row').first()).toContainText('ORD-1001');
  await expect(page.getByTestId('order-row').first()).toContainText('Aom');
});

test('T4: แสดงโปรโมชันสมาชิก', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.getByTestId('promo')).toHaveText('สมัครสมาชิกรับส่วนลด 5%');
});
