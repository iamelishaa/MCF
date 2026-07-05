# MCF Global Website Wrapper Mobile Application (React Native / Expo)

This is a production-ready, high-quality, and highly-optimized native mobile application built with **Expo** (TypeScript) that wraps the [MCF Global](https://mcfglobal.org/) website. 

The application has been carefully designed to comply with Google Play Store and Apple App Store guidelines by offering true native behaviors, complete offline support, domain security protections, and native integrations (sharing, web browser, native app intent routing).

---

## 📱 Features Implemented

*   **Offline Connectivity Shield**: Real-time network detection that intercepts connections and serves an offline state with a manual reconnect trigger.
*   **Loading Progress Indicator**: Smooth custom progress bar mapped to real-time loading ratios.
*   **Prevent Flash/Transitions**: Avoids white flashes between navigations by rendering a native `ActivityIndicator` over a cached layout container.
*   **Universal Protocol Schemes**: Automatically intercept link clicks and route `tel:`, `mailto:`, `sms:`, `whatsapp:`, and `maps:` directly to their respective native operating system applications.
*   **Security Domain Bound**: Prevents unknown navigation loops or redirection hacks by intercepting external clicks and loading them outside the app in secure system in-app browser tabs (`WebBrowser`).
*   **Native Share**: One-click native sheet share capability, which shares the current page URL.
*   **Android Hardware Back Support**: Integrates directly with Android's system back button so it traverses back within the WebView's history first, only exiting the app when the user is at the homepage.
*   **Adaptive App Icons & Splash**: Configured for adaptive launcher layouts with safe ratios.
*   **EAS Build and App Bundle Ready**: Preconfigured with `app.json` and `eas.json` profiles ready to be fed into Expo Application Services.

---

## 📁 Project Structure

```text
expo-app/
├── assets/                  # App Launcher Icons, Adaptive Icons, & Splashes
├── App.tsx                  # Main App entry containing WebView, BackHandlers, Share, & Network UI
├── app.json                 # Expo configuration file containing Permissions, Bundlers, & Target configs
├── eas.json                 # Expo EAS build configurations (Development, Preview, Production)
├── package.json             # NPM package manifest with necessary Expo and React Native packages
├── tsconfig.json            # TypeScript configuration extending Expo defaults
└── README.md                # This setup guide
```

---

## 🚀 Setup & Local Execution

Follow these steps to run the application on your computer.

### 1. Prerequisites
*   Install **Node.js** (LTS version recommended).
*   Install **Git**.
*   Install **Expo Go** on your physical phone (iOS App Store or Android Play Store) to test, or install Android Studio / Xcode for virtual emulation.

### 2. Install Dependencies
Navigate to the project root and install the dependencies:
```bash
cd expo-app
npm install
```

### 3. Start the Local Server
Boot up the Expo bundler:
```bash
npm start
```
*   **To run on Android Emulator**: Press `a` in the terminal.
*   **To run on iOS Simulator**: Press `i` in the terminal (macOS only).
*   **To run on physical device**: Scan the QR code printed in the terminal using the Expo Go app (Android) or the native iOS Camera app.

---

## 🛠️ Build and Deploy Configurations

This project is fully ready for **Expo Application Services (EAS)**, which handles server-side cloud compiling for Android and iOS.

### 1. Sign in to Expo CLI
If you do not have an Expo account, create one at [expo.dev](https://expo.dev/) and log in:
```bash
npm install -g eas-cli
eas login
```

### 2. Configure EAS Project
Generate a project ID inside the directory (creates connection with your Expo dashboard):
```bash
eas project:init
```

---

## 🤖 Android: Generating Google Play App Bundle (AAB)

To submit to the Google Play Console, you need an Android App Bundle (`.aab`):

1.  **Run the production EAS build command**:
    ```bash
    eas build --platform android --profile production
    ```
2.  **Keystore Configuration**:
    When prompted, select **"Let Expo handle the keystore"** to allow Expo to manage signing certificates securely on your behalf, or provide your existing Google Play keystore details if you already have one.
3.  **Download Bundle**:
    Once the cloud build completes, EAS will print a URL. Download your signed `.aab` file and upload it directly to the Google Play Console.

### 📱 Generating a testing APK for Android
If you want to install the app on a physical phone directly (via sideloading) for testing, run:
```bash
eas build --platform android --profile preview
```
This produces a direct `.apk` installer link.

---

## 🍎 iOS: Preparing for App Store Deployment

To compile the app for the Apple App Store, an Apple Developer Account is required.

1.  **Run the production EAS build command**:
    ```bash
    eas build --platform ios --profile production
    ```
2.  **Apple Authentication**:
    The CLI will prompt you to log in with your Apple ID and Developer account to auto-generate provisioning profiles, distribution certificates, and explicit App Store bundle registers.
3.  **Submission**:
    You can choose to auto-submit to TestFlight/App Store once compiled by adding `--auto-submit` or by running:
    ```bash
    eas submit --platform ios
    ```

### 📱 Generating an iOS Simulator build
To build an `.app` archive that runs on local simulators without needing an Apple Developer Account, run:
```bash
eas build --platform ios --profile preview --local
```

---

## 🔒 Security and Optimization Details

*   **Permissions**: The application minimizes risk by requesting only `INTERNET` and `ACCESS_NETWORK_STATE` permissions on Android. No location, camera, or contact permissions are configured unless you append them in `app.json`.
*   **Dom Storage & JS**: Set to `true` to ensure full CSS-in-JS responsiveness, modern web scripts, and storage caching on mcfglobal.org work identically to modern browser frameworks.
*   **In-App Web Browser**: When a user taps external links (e.g., social links, third-party articles), the app uses the lightweight system in-app browser `WebBrowser`, preventing the user from leaving the secure app sandbox while maintaining a native user flow.
