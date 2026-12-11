// ตัวอย่างเทสต์ "ที่ดี" สำหรับ QA-Test-Tracker ของพี่นิว (ใช้เป็นต้นแบบตอนเขียนเทสต์ให้ Mini Shop)
// หลักที่ใช้: locator จาก data-testid/role, web-first assertion, แต่ละเทสต์เริ่มจากสถานะสะอาด (context ใหม่ทุกเทสต์)
const { test, expect } = require('@playwright/test');

const TRACKER = '/Projects/QA-Test-Tracker/';

test.describe('QA Test Tracker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TRACKER);
  });

  test('โหลดข้อมูลตัวอย่างได้ 8 เคส และสถิติตรงกับข้อมูล', async ({ page }) => {
    await page.getByTestId('load-sample').click();

    await expect(page.getByTestId('case-row')).toHaveCount(8);
    await expect(page.getByTestId('stat-total')).toHaveText('8');
    await expect(page.getByTestId('stat-pass')).toHaveText('3');
    await expect(page.getByTestId('stat-fail')).toHaveText('1');
    await expect(page.getByTestId('stat-blocked')).toHaveText('1');
    await expect(page.getByTestId('stat-not-run')).toHaveText('3');
  });

  test('เพิ่มเคสใหม่ผ่านฟอร์มแล้วแสดงในตาราง', async ({ page }) => {
    await page.getByTestId('input-title').fill('Checkout ด้วยบัตรที่หมดอายุ');
    await page.getByTestId('select-module').selectOption('Checkout');
    // radio ถูกซ่อนเป็น "chip" (opacity:0 + pointer-events:none ใน components.css) ผู้ใช้คลิกที่ label
    // ถ้าสั่ง check() ที่ input ตรง ๆ จะได้ error "<label> intercepts pointer events" (บทที่ 5)
    await page.locator('label', { has: page.getByTestId('priority-high') }).click();
    await expect(page.getByTestId('priority-high')).toBeChecked();
    await page.getByTestId('input-steps').fill('1. เพิ่มสินค้า\n2. กรอกบัตรที่หมดอายุ\n3. กดชำระเงิน');
    await page.getByTestId('input-expected').fill('แสดงข้อความบัตรหมดอายุ และไม่ตัดเงิน');
    await page.getByTestId('submit-case').click();

    const row = page.getByTestId('case-row').filter({ hasText: 'Checkout ด้วยบัตรที่หมดอายุ' });
    await expect(row).toHaveCount(1);
    await expect(row).toHaveAttribute('data-status', 'not-run');
    await expect(page.getByTestId('stat-total')).toHaveText('1');
  });

  test('ชื่อเคสสั้นกว่า 5 ตัวอักษรต้องไม่ถูกบันทึก', async ({ page }) => {
    await page.getByTestId('input-title').fill('abc');
    await page.getByTestId('select-module').selectOption('Login');
    await page.getByTestId('input-steps').fill('ขั้นตอน');
    await page.getByTestId('input-expected').fill('ผลลัพธ์');
    await page.getByTestId('submit-case').click();

    await expect(page.locator('[data-error-for="title"]')).not.toBeEmpty();
    await expect(page.getByTestId('input-title')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByTestId('case-row')).toHaveCount(0);
  });

  test('ลบเคสต้องยืนยันผ่าน dialog และยกเลิกได้', async ({ page }) => {
    await page.getByTestId('load-sample').click();
    await expect(page.getByTestId('case-row')).toHaveCount(8);

    const firstRow = page.getByTestId('case-row').first();
    await firstRow.getByTestId('row-delete').click();
    await expect(page.getByTestId('confirm-dialog')).toBeVisible();
    await page.getByTestId('confirm-cancel').click();
    await expect(page.getByTestId('case-row')).toHaveCount(8);

    await firstRow.getByTestId('row-delete').click();
    await page.getByTestId('confirm-ok').click();
    await expect(page.getByTestId('case-row')).toHaveCount(7);
  });

  test('กรองตามสถานะ fail เหลือเฉพาะเคสที่ไม่ผ่าน', async ({ page }) => {
    await page.getByTestId('load-sample').click();
    await page.getByTestId('filter-status').selectOption('fail');

    await expect(page.getByTestId('case-row')).toHaveCount(1);
    await expect(page.getByTestId('case-row')).toHaveAttribute('data-status', 'fail');
  });

  test('ค้นหาด้วยคำ (ผ่าน debounce) แล้วเจอเคสที่ตรง', async ({ page }) => {
    await page.getByTestId('load-sample').click();
    await page.getByTestId('search-input').fill('locked_out_user');

    // ไม่ต้องรอ 250ms เอง: assertion รอจนผลตรง
    await expect(page.getByTestId('case-row')).toHaveCount(1);
  });

  test('เปลี่ยนสถานะในแถวแล้วสถิติอัปเดตทันที', async ({ page }) => {
    await page.getByTestId('load-sample').click();
    const row = page.getByTestId('case-row').filter({ hasText: 'Login โดยไม่กรอก password' });
    await row.getByTestId('row-status').selectOption('pass');

    await expect(page.getByTestId('stat-fail')).toHaveText('0');
    await expect(page.getByTestId('stat-pass')).toHaveText('4');
  });

  test('ข้อมูลยังอยู่หลังรีโหลด (localStorage)', async ({ page }) => {
    await page.getByTestId('load-sample').click();
    await expect(page.getByTestId('case-row')).toHaveCount(8);
    await page.reload();
    await expect(page.getByTestId('case-row')).toHaveCount(8);
  });
});
