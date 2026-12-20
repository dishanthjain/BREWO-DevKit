$ErrorActionPreference = 'Stop'
$installer = Get-ChildItem verified-downloads/*Setup.exe | Select-Object -First 1
if (-not $installer) { throw 'Installer missing' }
Get-AuthenticodeSignature $installer.FullName | Format-List Status,StatusMessage
$install = Join-Path $env:RUNNER_TEMP 'brewo-installed'
$process = Start-Process -FilePath $installer.FullName -ArgumentList @('/S', "/D=$install") -Wait -PassThru
if ($process.ExitCode -ne 0) { throw "Installer exit code: $($process.ExitCode)" }
$exe = Join-Path $install 'BREWO DevKit.exe'
if (-not (Test-Path $exe)) { throw "Installed executable missing: $exe" }
Get-AuthenticodeSignature $exe | Format-List Status,StatusMessage
node scripts/release-verification/smoke-packaged.cjs $exe
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
