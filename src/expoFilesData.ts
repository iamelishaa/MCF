export interface ExpoFile {
  name: string;
  path: string;
  language: string;
  content: string;
}

export const EXPO_FILES: ExpoFile[] = [
  {
    name: "App.tsx",
    path: "App.tsx",
    language: "typescript",
    content: `import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  BackHandler,
  Platform,
  SafeAreaView,
  StatusBar,
  Share,
  Linking,
} from 'react-native';
import { WebView, WebViewNavigation } from 'react-native-webview';
import NetInfo from '@react-native-community/netinfo';
import * as WebBrowser from 'expo-web-browser';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';

// Prevent the splash screen from auto-hiding until we check initial network state
SplashScreen.preventAutoHideAsync().catch(() => {});

// Configure notifications behavior when received in the foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function registerForPushNotificationsAsync() {
  let token = '';
  
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#1A365D',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.warn('Failed to get push token for push notification!');
      return '';
    }
    
    try {
      const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? '';
      token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
    } catch (e) {
      console.warn('Error getting Expo push token:', e);
      // Fallback for local testing or dev without specific projectId
      token = 'ExponentPushToken[mock-local-token]';
    }
  } else {
    token = 'ExponentPushToken[emulator-mock-token]';
  }

  return token;
}

const TARGET_DOMAIN = 'mcfglobal.org';
const INITIAL_URL = 'https://' + TARGET_DOMAIN + '/';

// Mobile optimization script injected dynamically into the WebView (uses quotes instead of backticks to prevent template collision)
const INJECTED_MOBILE_OPTIMIZER = "(function() { var meta = document.querySelector('meta[name=\"viewport\"]'); if (!meta) { meta = document.createElement('meta'); meta.name = 'viewport'; document.getElementsByTagName('head')[0].appendChild(meta); } meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes'; var style = document.createElement('style'); style.innerHTML = 'html, body { max-width: 100% !important; overflow-x: hidden !important; -webkit-overflow-scrolling: touch !important; } table, .table, .grid, .container, .row, .wrap, .wrapper, [style*=\"width\"] { max-width: 100% !important; box-sizing: border-box !important; } img, video, iframe { max-width: 100% !important; height: auto !important; } aside, .sidebar, #sidebar { width: 100% !important; float: none !important; margin: 0 !important; }'; document.head.appendChild(style); })(); true;";

export default function App() {
  const webViewRef = useRef<WebView>(null);
  const [isConnected, setIsConnected] = useState<boolean | null>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [hasError, setHasError] = useState<boolean>(false);
  const [currentUrl, setCurrentUrl] = useState<string>(INITIAL_URL);
  const [canGoBack, setCanGoBack] = useState<boolean>(false);

  // Notifications State & Listeners
  const [expoPushToken, setExpoPushToken] = useState<string>('');
  const [notification, setNotification] = useState<Notifications.Notification | null>(null);
  const notificationListener = useRef<Notifications.Subscription>();
  const responseListener = useRef<Notifications.Subscription>();

  // 1. Monitor network connectivity status
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connectionStatus = state.isConnected && (state.isInternetReachable ?? true);
      setIsConnected(connectionStatus);
      
      // Hide splash screen once we have determined network status
      SplashScreen.hideAsync().catch(() => {});
    });

    return () => unsubscribe();
  }, []);

  // Register push notifications and handle listeners
  useEffect(() => {
    registerForPushNotificationsAsync().then((token) => {
      if (token) {
        setExpoPushToken(token);
        console.log('Registered for Push Notifications with token:', token);
      }
    });

    // Handle notification received in foreground
    notificationListener.current = Notifications.addNotificationReceivedListener((notif) => {
      setNotification(notif);
    });

    // Handle user tapping/clicking a notification (foreground, background or closed)
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      const targetUrl = response.notification.request.content.data?.url;
      if (targetUrl && webViewRef.current) {
        // Direct WebView navigation to the notification target page!
        webViewRef.current.injectJavaScript(\`window.location.href = '\${targetUrl}';\`);
      }
    });

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(notificationListener.current);
      }
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  // 2. Handle Android Hardware Back Button
  useEffect(() => {
    const onBackPress = () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true; // Prevent default behavior (app exit)
      }
      return false; // Exit app
    };

    if (Platform.OS === 'android') {
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
    }

    return () => {
      if (Platform.OS === 'android') {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      }
    };
  }, [canGoBack]);

  // 3. Handle Native Shares
  const handleShare = async () => {
    try {
      await Share.share({
        message: \`Explore the Creator's blueprint on Metaphysics Christ Foundation: \${currentUrl}\`,
        url: currentUrl, // iOS support
        title: 'Metaphysics Christ Foundation',
      });
    } catch (error) {
      console.error('Error sharing page:', error);
    }
  };

  // 4. Force Reload Web Page (Retry Action)
  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    if (webViewRef.current) {
      webViewRef.current.reload();
    }
  };

  // 5. Navigate Home
  const handleGoHome = () => {
    setHasError(false);
    setIsLoading(true);
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(\`window.location.href = '\${INITIAL_URL}';\`);
    }
  };

  // 6. Security & Custom URL Schemes Handler
  const handleUrlScheme = async (url: string): Promise<boolean> => {
    const lowercaseUrl = url.toLowerCase();

    // Check custom URL schemes (tel:, mailto:, sms:, whatsapp:, maps:)
    if (
      lowercaseUrl.startsWith('tel:') ||
      lowercaseUrl.startsWith('mailto:') ||
      lowercaseUrl.startsWith('sms:') ||
      lowercaseUrl.startsWith('whatsapp:') ||
      lowercaseUrl.includes('maps.google.com') ||
      lowercaseUrl.includes('maps.apple.com')
    ) {
      try {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
        } else {
          // If scheme is whatsapp or maps but not natively handled, alert or fallback
          await Linking.openURL(url);
        }
      } catch (err) {
        console.warn('Failed to open native url scheme:', err);
      }
      return false; // Stop loading in WebView
    }

    // Domain security check: Only load mcfglobal.org domain inside the app
    try {
      const parsedUrl = new URL(url);
      const isTargetDomain = 
        parsedUrl.hostname === TARGET_DOMAIN || 
        parsedUrl.hostname.endsWith(\`.\${TARGET_DOMAIN}\`);

      if (!isTargetDomain) {
        // External link: open in safe external in-app browser or default browser
        await WebBrowser.openBrowserAsync(url);
        return false; // Stop loading in WebView
      }
    } catch (e) {
      // Invalid URL format
      return false;
    }

    return true; // Safe to load inside WebView
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Sleek Top Navigation/Utility Bar */}
      <View style={styles.topBar}>
        <Text style={styles.appTitle}>MCF Foundation</Text>
        <View style={styles.rightActions}>
          <TouchableOpacity 
            onPress={handleShare} 
            style={styles.actionButton}
            accessibilityLabel="Share Current Page"
          >
            <Text style={styles.actionButtonText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Progressive Loading Line Indicator */}
      {isLoading && (
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: \`\${loadProgress * 100}%\` }]} />
        </View>
      )}

      {/* Main WebView Container */}
      <View style={styles.webviewWrapper}>
        {isConnected === false ? (
          /* Offline screen */
          <View style={styles.overlayContainer}>
            <Text style={styles.errorIcon}>📡</Text>
            <Text style={styles.errorTitle}>You're Offline</Text>
            <Text style={styles.errorSub}>Please check your internet connection and try again.</Text>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
              <Text style={styles.retryButtonText}>Check Connection</Text>
            </TouchableOpacity>
          </View>
        ) : hasError ? (
          /* Loading Error Screen */
          <View style={styles.overlayContainer}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorTitle}>Failed to load page</Text>
            <Text style={styles.errorSub}>The page could not be fetched. Check your network or server status.</Text>
            <View style={styles.errorButtonContainer}>
              <TouchableOpacity style={styles.secondaryButton} onPress={handleGoHome}>
                <Text style={styles.secondaryButtonText}>Go Home</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                <Text style={styles.retryButtonText}>Retry Page</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <WebView
            ref={webViewRef}
            source={{ uri: INITIAL_URL }}
            style={styles.webView}
            
            // Core Performance & Features
            javaScriptEnabled={true}
            domStorageEnabled={true}
            allowsBackForwardNavigationGestures={true} // iOS swipe navigation
            pullToRefreshEnabled={true} // Enabled pull-to-refresh
            sharedCookiesEnabled={true}
            cacheEnabled={true}
            injectedJavaScript={INJECTED_MOBILE_OPTIMIZER}
            onMessage={() => {}} // required for injectedJavaScript to work seamlessly on some platforms
            
            // Events
            onLoadStart={() => {
              setIsLoading(true);
              setHasError(false);
            }}
            onLoadEnd={() => {
              setIsLoading(false);
              setLoadProgress(0);
            }}
            onLoadProgress={({ nativeEvent }) => {
              setLoadProgress(nativeEvent.progress);
            }}
            onError={() => {
              setHasError(true);
              setIsLoading(false);
            }}
            onHttpError={() => {
              // Only trigger on catastrophic HTTP loading issues
              setHasError(true);
              setIsLoading(false);
            }}
            onNavigationStateChange={(navState: WebViewNavigation) => {
              setCurrentUrl(navState.url);
              setCanGoBack(navState.canGoBack);
            }}
            
            // Link Interception and handling
            onShouldStartLoadWithRequest={(request) => {
              // Perform URL parsing and scheme blocking
              const allowed = handleUrlScheme(request.url);
              // Since handleUrlScheme is async, we do an immediate return
              // but block known native schemes and external domains instantly:
              const isHttpOrHttps = request.url.startsWith('http://') || request.url.startsWith('https://');
              
              if (!isHttpOrHttps) {
                handleUrlScheme(request.url);
                return false;
              }
              
              const isTarget = request.url.includes(TARGET_DOMAIN);
              if (!isTarget) {
                handleUrlScheme(request.url);
                return false;
              }
              
              return true;
            }}
            
            // Smooth view overlay when loading initially
            renderLoading={() => (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#0EA5E9" />
              </View>
            )}
            startInLoadingState={true}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  appTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  progressBarBg: {
    height: 3,
    width: '100%',
    backgroundColor: '#F1F5F9',
    position: 'absolute',
    top: 52,
    zIndex: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#0EA5E9',
  },
  webviewWrapper: {
    flex: 1,
    position: 'relative',
  },
  webView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  errorSub: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  errorButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  retryButton: {
    backgroundColor: '#0EA5E9',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    shadowColor: '#0EA5E9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  retryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
  },
});`
  },
  {
    name: "app.json",
    path: "app.json",
    language: "json",
    content: `{
  "expo": {
    "name": "MCF Foundation",
    "slug": "mcf-foundation-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#FFFFFF"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "foundation.mcf.app",
      "infoPlist": {
        "NSAppTransportSecurity": {
          "NSAllowsArbitraryLoads": false,
          "NSExceptionDomains": {
            "mcf.foundation": {
              "NSIncludesSubdomains": true,
              "NSExceptionAllowsInsecureHTTPLoads": false
            }
          }
        }
      }
    },
    "android": {
      "package": "foundation.mcf.app",
      "versionCode": 1,
      "permissions": [
        "INTERNET",
        "ACCESS_NETWORK_STATE",
        "POST_NOTIFICATIONS"
      ],
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFFFFF"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "plugins": [
      [
        "expo-splash-screen",
        {
          "image": "./assets/splash-icon.png",
          "resizeMode": "contain",
          "backgroundColor": "#FFFFFF"
        }
      ],
      [
        "expo-notifications",
        {
          "icon": "./assets/notification-icon.png",
          "color": "#1A365D"
        }
      ]
    ]
  }
}`
  },
  {
    name: "eas.json",
    path: "eas.json",
    language: "json",
    content: `{
  "cli": {
    "version": ">= 10.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "distribution": "store",
      "android": {
        "buildType": "app-bundle"
      },
      "ios": {
        "simulator": false
      }
    }
  },
  "submit": {
    "production": {}
  }
}`
  },
  {
    name: "package.json",
    path: "package.json",
    language: "json",
    content: `{
  "name": "mcf-global-app",
  "version": "1.0.0",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "ts:check": "tsc"
  },
  "dependencies": {
    "expo": "~52.0.28",
    "expo-status-bar": "~2.0.1",
    "react": "18.3.1",
    "react-native": "0.76.8",
    "react-native-webview": "13.12.5",
    "@react-native-community/netinfo": "11.4.1",
    "expo-sharing": "~13.0.1",
    "expo-web-browser": "~14.0.2",
    "expo-splash-screen": "~0.29.21",
    "react-native-safe-area-context": "4.12.0",
    "expo-notifications": "~0.29.21",
    "expo-device": "~7.0.2",
    "expo-constants": "~17.0.3"
  },
  "devDependencies": {
    "@babel/core": "^7.25.2",
    "@types/react": "~18.3.12",
    "typescript": "~5.3.3"
  },
  "private": true
}`
  },
  {
    name: "tsconfig.json",
    path: "tsconfig.json",
    language: "json",
    content: `{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true
  }
}`
  },
  {
    name: "README.md",
    path: "README.md",
    language: "markdown",
    content: `# MCF Global Website Wrapper Mobile Application (React Native / Expo)

This is a production-ready, high-quality, and highly-optimized native mobile application built with **Expo** (TypeScript) that wraps the [MCF Global](https://mcfglobal.org/) website. 

The application has been carefully designed to comply with Google Play Store and Apple App Store guidelines by offering true native behaviors, complete offline support, domain security protections, and native integrations (sharing, web browser, native app intent routing).

---

## 📱 Features Implemented

*   **Offline Connectivity Shield**: Real-time network detection that intercepts connections and serves an offline state with a manual reconnect trigger.
*   **Loading Progress Indicator**: Smooth custom progress bar mapped to real-time loading ratios.
*   **Prevent Flash/Transitions**: Avoids white flashes between navigations by rendering a native \`ActivityIndicator\` over a cached layout container.
*   **Universal Protocol Schemes**: Automatically intercept link clicks and route \`tel:\`, \`mailto:\`, \`sms:\`, \`whatsapp:\`, and \`maps:\` directly to their respective native operating system applications.
*   **Security Domain Bound**: Prevents unknown navigation loops or redirection hacks by intercepting external clicks and loading them outside the app in secure system in-app browser tabs (\`WebBrowser\`).
*   **Native Share**: One-click native sheet share capability, which shares the current page URL.
*   **Android Hardware Back Support**: Integrates directly with Android's system back button so it traverses back within the WebView's history first, only exiting the app when the user is at the homepage.
*   **Adaptive App Icons & Splash**: Configured for adaptive launcher layouts with safe ratios.
*   **EAS Build and App Bundle Ready**: Preconfigured with \`app.json\` and \`eas.json\` profiles ready to be fed into Expo Application Services.
*   **Push Notifications Engine**: Integrated with \`expo-notifications\` and \`expo-device\` to enable cross-platform push notifications with custom target action URLs (e.g., directing users straight to donation or program updates).

---

## 📁 Project Structure

\`\`\`text
expo-app/
├── assets/                  # App Launcher Icons, Adaptive Icons, & Splashes
├── App.tsx                  # Main App entry containing WebView, BackHandlers, Share, & Network UI
├── app.json                 # Expo configuration file containing Permissions, Bundlers, & Target configs
├── eas.json                 # Expo EAS build configurations (Development, Preview, Production)
├── package.json             # NPM package manifest with necessary Expo and React Native packages
├── tsconfig.json            # TypeScript configuration extending Expo defaults
└── README.md                # This setup guide
\`\`\`

---

## 🚀 Setup & Local Execution

Follow these steps to run the application on your computer.

### 1. Prerequisites
*   Install **Node.js** (LTS version recommended).
*   Install **Git**.
*   Install **Expo Go** on your physical phone (iOS App Store or Android Play Store) to test, or install Android Studio / Xcode for virtual emulation.

### 2. Install Dependencies
Navigate to the project root and install the dependencies:
\`\`\`bash
cd expo-app
npm install
\`\`\`

### 3. Start the Local Server
Boot up the Expo bundler:
\`\`\`bash
npm start
\`\`\`
*   **To run on Android Emulator**: Press \`a\` in the terminal.
*   **To run on iOS Simulator**: Press \`i\` in the terminal (macOS only).
*   **To run on physical device**: Scan the QR code printed in the terminal using the Expo Go app (Android) or the native iOS Camera app.

---

## 🛠️ Build and Deploy Configurations

This project is fully ready for **Expo Application Services (EAS)**, which handles server-side cloud compiling for Android and iOS.

### 1. Sign in to Expo CLI
If you do not have an Expo account, create one at [expo.dev](https://expo.dev/) and log in:
\`\`\`bash
npm install -g eas-cli
eas login
\`\`\`

### 2. Configure EAS Project
Generate a project ID inside the directory (creates connection with your Expo dashboard):
\`\`\`bash
eas project:init
\`\`\`

---

## 🤖 Android: Generating Google Play App Bundle (AAB)

To submit to the Google Play Console, you need an Android App Bundle (\`.aab\`):

1.  **Run the production EAS build command**:
    \`\`\`bash
    eas build --platform android --profile production
    \`\`\`
2.  **Keystore Configuration**:
    When prompted, select **"Let Expo handle the keystore"** to allow Expo to manage signing certificates securely on your behalf, or provide your existing Google Play keystore details if you already have one.
3.  **Download Bundle**:
    Once the cloud build completes, EAS will print a URL. Download your signed \`.aab\` file and upload it directly to the Google Play Console.

---

## 🍎 iOS: Preparing for App Store Deployment

To compile the app for the Apple App Store, an Apple Developer Account is required.

1.  **Run the production EAS build command**:
    \`\`\`bash
    eas build --platform ios --profile production
    \`\`\`
2.  **Apple Authentication**:
    The CLI will prompt you to log in with your Apple ID and Developer account to auto-generate provisioning profiles, distribution certificates, and explicit App Store bundle registers.
3.  **Submission**:
    You can choose to auto-submit to TestFlight/App Store once compiled by adding \`--auto-submit\` or by running:
    \`\`\`bash
    eas submit --platform ios
    \`\`\`
`
  }
];
