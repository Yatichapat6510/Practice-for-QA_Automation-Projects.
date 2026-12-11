# k6 Learning Lab

ชุดแบบฝึกจาก Phase 1–7 ของหลักสูตร k6: HTTP/API, lifecycle, data, scenarios, metrics/reporting, browser testing และ CI/CD ทุก API test ใช้ `http://localhost:8080` เป็นค่าเริ่มต้น จึงรันแบบ offline ได้

## เริ่มต้นครั้งเดียว

เปิด Terminal 1 แล้วเปิด API mock:

```powershell
node .\tests\mock-server.js
```

เปิด Terminal 2 แล้วเปิดเว็บไซต์ mock (จำเป็นสำหรับ browser tests):

```powershell
node .\tests\site-mock.js
```

## รันแบบฝึก

เปิด Terminal ใหม่ ใช้คำสั่งผ่าน wrapper (ไม่ต้องปรับ PowerShell execution policy):

```powershell
.\k6.ps1 run .\tests\01-smoke.js
.\k6.ps1 run .\tests\02-lifecycle.js
.\k6.ps1 run .\tests\02-core-concepts.js
.\k6.ps1 run .\tests\03-http-api.js
.\k6.ps1 run .\tests\04-scenarios.js
.\k6.ps1 run -e TYPE=spike -e SCALE=0.05 .\tests\04-load-profiles.js
.\k6.ps1 run .\tests\05-metrics-report.js
```

Browser tests ต้องมี Chrome หรือ Chromium:

```powershell
.\k6.ps1 run .\tests\06-browser-login.js
.\k6.ps1 run .\tests\06-browser-checkout.js
```

## ไฟล์สำคัญ

- `lib/` — BASE_URL, threshold กลาง และ API helper
- `data/` — ข้อมูล test ที่ใช้ร่วมกัน
- `tests/` — test แยกตาม Phase
- `.github/workflows/k6-smoke.yml` — smoke test บน GitHub Actions
- `docker-compose.yml` — รัน API mock และ k6 ด้วย Docker Compose

## คำสั่งเสริม

```powershell
# ตรวจรูปแบบเก่าที่ไม่เข้ากับ k6 v2
node .\tests\k6-v2-audit.js .

# รันผ่าน Docker
docker compose up --abort-on-container-exit --exit-code-from k6
```
