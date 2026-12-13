# kweb-casheir (Windows .exe)
Runs fully offline. Built with Electron on GitHub Actions (windows-latest).

## Build
1. Upload everything in this folder to a GitHub repo (create .github/workflows/build-exe.yml by hand if it does not upload).
2. Actions tab > Build Cashier EXE > Run workflow.
3. Download the Cashier-exe artifact, unzip, run kweb-casheir-Setup-x.x.x.exe.
The installer is unsigned, so Windows SmartScreen may warn: More info > Run anyway.

## Update
1. Replace www/index.html (and any other changed file) in the repo, raise "version" in package.json, commit.
2. Wait for the green build, download the new Setup exe and run it over the old app. Do not uninstall first.
Data lives in %APPDATA%\Cashier and is kept on update.
