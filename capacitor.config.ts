import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.margrens.pay',
  appName: 'Margrens Pay',
  webDir: 'www',

  server: {
    url: 'https://margrens.pythonanywhere.com',
    cleartext: false,
    allowNavigation: [
      'margrens.pythonanywhere.com'
    ]
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#211044',
      showSpinner: false
    }
  },

  android: {
    allowMixedContent: false
  }
};

export default config;
