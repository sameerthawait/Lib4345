# Practical 14: API Loading and Error Handling

## Aim
API Loading and Error Handling.

## Requirements
- Windows laptop
- Node.js LTS and npm
- Visual Studio Code
- Expo Go installed on an Android phone
- Main Expo project created using the root `README.md`

## Step 1 — Open the main project
Open the **main Expo project folder** in VS Code. Select Terminal → New Terminal. Make sure the terminal is in the project root, where `package.json` is located.

## Step 2 — Install package(s)
No extra npm package is required for this practical.

## Step 3 — Add and execute this practical
1. Copy `Practical-14/App.js` into the project root as `App.js`, replacing the existing file.
2. Save the file and check the app on your Android phone.
3. Observe the loading indicator and result. To test the error state, temporarily use an invalid API URL, reload, then restore the correct URL.
4. Make sure the phone has an active internet connection.

## Step 4 — Start or reload Expo
If Expo is not running, execute from the project root:

```bash
npx expo start
```

If Expo is already running, save `App.js` and wait for Fast Refresh. If the app does not refresh correctly, stop Expo with `Ctrl+C`, then run:

```bash
npx expo start -c
```

Scan the QR code using Expo Go on Android. Keep the laptop and phone on the same Wi-Fi network. If local connection does not work, try:

```bash
npx expo start --tunnel
```

## Step 5 — Expected output
A loading indicator, API result on success, and an error message if the request fails.

## Troubleshooting
- **`npm` or `npx` is not recognized:** Install Node.js LTS, reopen VS Code, then check `node -v` and `npm -v`.
- **Package/module not found:** Run the installation command above from the project root.
- **QR code will not connect:** Check both devices are on the same Wi-Fi, allow Node.js through Windows Firewall, or try tunnel mode.
- **API data does not load:** Check the phone's internet connection.
- **Camera does not open:** Test on a physical Android phone and grant camera permission in Android settings.
- **Navigation package version conflict:** Run `npx expo install --fix`, then restart Expo.

## Viva preparation
Be ready to explain the aim, main components/hooks, how the code works, and the expected output.

## GitHub upload
From the main project root, run:

```bash
git add .
git commit -m "Add or update Practical 14"
git push
```
