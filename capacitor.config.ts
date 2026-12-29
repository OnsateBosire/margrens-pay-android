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

  android: {
    allowMixedContent: false
  }
};

export default config;
