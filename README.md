# React Native Lab Practicals (18 Tasks)

This repository contains separate `App.js` files for all 18 practicals in the supplied Practical Tasks sheet.

## Software required
- Node.js LTS
- VS Code
- Expo Go on your phone (or Android Studio emulator)
- Git and a GitHub account

## Initial setup
1. Install Node.js LTS from https://nodejs.org/
2. Install VS Code from https://code.visualstudio.com/
3. Extract this repository ZIP and open the extracted folder in VS Code.
4. Open Terminal in VS Code and run:

```bash
npm install
npx expo start
```

5. For a physical phone, install **Expo Go**, scan the QR code, and keep phone and laptop on the same Wi-Fi network.
6. For an Android emulator, start the emulator first, then run `npx expo start` and press `a`.

## How to run a practical
Each `Practical-XX` folder contains its own `App.js` and short README. This is one Expo project with 18 alternative practical screens, not 18 separate installed apps.

1. Make a backup of the current root `App.js` if needed.
2. Copy `Practical-XX/App.js` to the project root and replace the root `App.js`.
3. Save the file. Expo should reload automatically.
4. Test the practical.

### Special requirements
- Practical 7 and 8 use React Navigation. The navigation packages are already listed in `package.json`.
- Practical 15 and 16 use AsyncStorage. The package is already listed.
- Practical 17 and 18 use Expo Camera. Test on a **real phone** and grant camera permission. Camera support may be limited in web preview or some emulators.
- Internet is required for Practicals 9, 10, 13 and 14, and for the remote profile image in Practical 1.

If Expo reports that a native package version does not match, run:

```bash
npx expo install --fix
```

## Upload to GitHub
1. Create a new repository on https://github.com/new (for example, `react-native-lab-practicals`).
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. In the terminal, run:

```bash
git init
git add .
git commit -m "Add 18 React Native lab practicals"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/react-native-lab-practicals.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not upload `node_modules`; it is excluded by `.gitignore`.

## Important for the lab exam
For each task, be ready to explain:
- **Aim:** What the program is designed to do.
- **Components/hooks:** Which React Native components or React hooks are used.
- **Working:** What happens when the app runs and when you tap a button.
- **Output:** Show the result on the emulator or phone.

## Practical index
- [Practical 01: Student Profile Screen](Practical-01/README.md) — code: `Practical-01/App.js`
- [Practical 02: Reusable Student Component using Props](Practical-02/README.md) — code: `Practical-02/App.js`
- [Practical 03: Attendance Counter using useState](Practical-03/README.md) — code: `Practical-03/App.js`
- [Practical 04: Interactive User Input](Practical-04/README.md) — code: `Practical-04/App.js`
- [Practical 05: Dynamic Course List using ScrollView](Practical-05/README.md) — code: `Practical-05/App.js`
- [Practical 06: Course Attendance Application](Practical-06/README.md) — code: `Practical-06/App.js`
- [Practical 07: Bottom Tab Navigation](Practical-07/README.md) — code: `Practical-07/App.js`
- [Practical 08: Two Screen Stack Navigation](Practical-08/README.md) — code: `Practical-08/App.js`
- [Practical 09: Fetch REST API Data](Practical-09/README.md) — code: `Practical-09/App.js`
- [Practical 10: Display JSON Records using FlatList](Practical-10/README.md) — code: `Practical-10/App.js`
- [Practical 11: Fade In Animation](Practical-11/README.md) — code: `Practical-11/App.js`
- [Practical 12: Interactive Replay Animation](Practical-12/README.md) — code: `Practical-12/App.js`
- [Practical 13: Fetch Posts and Display Titles](Practical-13/README.md) — code: `Practical-13/App.js`
- [Practical 14: API Loading and Error Handling](Practical-14/README.md) — code: `Practical-14/App.js`
- [Practical 15: Store Preferences using AsyncStorage](Practical-15/README.md) — code: `Practical-15/App.js`
- [Practical 16: Retrieve Stored Data using AsyncStorage](Practical-16/README.md) — code: `Practical-16/App.js`
- [Practical 17: Request Camera Permission](Practical-17/README.md) — code: `Practical-17/App.js`
- [Practical 18: Capture and Display Photograph](Practical-18/README.md) — code: `Practical-18/App.js`

## API used
The API practicals use JSONPlaceholder, a public testing API: https://jsonplaceholder.typicode.com/

## Note
These examples are beginner-friendly lab implementations. Change sample student names, roll numbers, and course details to match your lab instructions if required.

## Per-practical execution guides
Every `Practical-XX` folder has its own detailed `README.md` with the aim, requirements, exact package-install commands (where needed), how to replace the root `App.js`, Expo start/restart commands, Android QR-code instructions, expected output, troubleshooting, viva reminders, and GitHub commands.

**Important:** The 18 folders are alternative implementations inside one Expo project, not 18 separate apps. Run one practical at a time by copying its `App.js` into the project root. Run npm and Expo commands from the root folder containing `package.json`.
