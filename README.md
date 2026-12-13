# kweb-casheir (Windows .exe)
Runs fully offline. Built with Electron on GitHub Actions (windows-latest). Auto-updates from this repo's GitHub Releases.

## Build / publish an update
1. Change files (usually www/index.html) and RAISE "version" in package.json (for example 1.2.0 -> 1.2.1). Commit to main.
2. Actions tab: wait for the green check. The workflow builds the exe AND creates a GitHub Release for the new version.
3. Customers' apps find the release, download it, and offer to restart. Data is kept (%APPDATA%\Cashier).
Keep this repo PUBLIC, or customers' apps cannot download updates.
Always raise the version. Same version again = no update is offered.

## First install / manual install
Download the exe from the release (or the Cashier-exe artifact) and run it. SmartScreen: More info > Run anyway.
