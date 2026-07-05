import React, { useState, useEffect, useRef } from 'react';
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
const INITIAL_URL = `https://${TARGET_DOMAIN}/`;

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
        webViewRef.current.injectJavaScript(`window.location.href = '${targetUrl}';`);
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
        message: `Check out this page on MCF Global: ${currentUrl}`,
        url: currentUrl, // iOS support
        title: 'Share MCF Global',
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
      webViewRef.current.injectJavaScript(`window.location.href = '${INITIAL_URL}';`);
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
        parsedUrl.hostname.endsWith(`.${TARGET_DOMAIN}`);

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
        <Text style={styles.appTitle}>MCF Global</Text>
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
          <View style={[styles.progressBarFill, { width: `${loadProgress * 100}%` }]} />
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
});
