param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$K6Arguments
)

$localK6 = Join-Path $PSScriptRoot '.tools\\k6\\k6.exe'

if (Test-Path $localK6) {
  & $localK6 @K6Arguments
  exit $LASTEXITCODE
}

$systemK6 = Get-Command k6 -ErrorAction SilentlyContinue
if ($systemK6) {
  & $systemK6.Source @K6Arguments
  exit $LASTEXITCODE
}

Write-Error 'ไม่พบ k6 กรุณาติดตั้ง k6 หรือวาง k6.exe ไว้ใน .tools\\k6'
exit 1
