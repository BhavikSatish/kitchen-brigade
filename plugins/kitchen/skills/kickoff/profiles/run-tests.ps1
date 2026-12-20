# Runs the Unity tests headless (batchmode) and prints a summary. The editor must be closed (project lock).
# Usage (Claude's PowerShell tool, directly): & .\tools\run-tests.ps1 [-Platform EditMode|PlayMode|All]
# Usage (your own terminal): powershell -ExecutionPolicy Bypass -File tools\run-tests.ps1
# Exit code 0 = all passed, 1 = failures or no results. Results and logs go to Logs/tests/ (git-ignored).
# Proven on Unity 6 on Windows. Assumes the editor is installed by Unity Hub in its default folder.
param([ValidateSet('EditMode', 'PlayMode', 'All')][string]$Platform = 'All')

$project = Split-Path -Parent $PSScriptRoot
$folder = Split-Path -Leaf $project
$version = (Select-String -Path "$project\ProjectSettings\ProjectVersion.txt" -Pattern '^m_EditorVersion: (.+)$').Matches[0].Groups[1].Value
$unity = "C:\Program Files\Unity\Hub\Editor\$version\Editor\Unity.exe"
if (-not (Test-Path $unity)) { Write-Error "Unity $version not found at $unity"; exit 1 }
if (Get-Process Unity -ErrorAction SilentlyContinue | Where-Object MainWindowTitle -like "*$folder*") {
    Write-Error 'The editor has this project open: close it, or run the tests through the MCP.'; exit 1
}

$out = "$project\Logs\tests"
New-Item -ItemType Directory -Force $out | Out-Null
Remove-Item "$out\*.png" -ErrorAction SilentlyContinue # pictures from tests; never leave old ones looking current
$platforms = if ($Platform -eq 'All') { 'EditMode', 'PlayMode' } else { , $Platform }
$failed = $false

foreach ($p in $platforms) {
    $xml = "$out\$p.xml"; $log = "$out\$p.log"
    Remove-Item $xml -ErrorAction SilentlyContinue
    Write-Host "Running $p tests..."
    $proc = Start-Process $unity -PassThru -Wait -WindowStyle Hidden -ArgumentList @(
        '-batchmode', '-projectPath', "`"$project`"", '-runTests', '-testPlatform', $p,
        '-testResults', "`"$xml`"", '-logFile', "`"$log`"")
    if (-not (Test-Path $xml)) { Write-Host "  no results (exit $($proc.ExitCode)); see $log"; $failed = $true; continue }

    $run = ([xml](Get-Content $xml -Raw)).'test-run'
    Write-Host "  $($run.result): $($run.passed)/$($run.total) passed, $($run.failed) failed, $($run.skipped) skipped"
    foreach ($case in $run.SelectNodes('//test-case[@result="Failed"]')) {
        Write-Host "  FAIL $($case.fullname)"
        Write-Host "       $("$($case.SelectSingleNode('failure/message').InnerText)".Trim())"
    }
    if ($run.failed -ne '0' -or $run.total -eq '0') { $failed = $true }
}
Get-ChildItem "$out\*.png" -ErrorAction SilentlyContinue | ForEach-Object { Write-Host "Picture: $($_.FullName)" }
if ($failed) { exit 1 } else { exit 0 }
