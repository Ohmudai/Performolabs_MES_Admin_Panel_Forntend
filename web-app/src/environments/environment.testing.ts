import packageInfo from '../../package.json';

export const environment = {
  production: false,
  testing: true,
  env: 'testing',
  appVersion: packageInfo.version,
  GoogleMapAPI: 'AIzaSyAChufWiMfwsmyX3Se1dRaN4t31z0xmIMo&v',
  apiUrl: 'http://127.0.0.1:8000',
  wsUrl: 'ws://127.0.0.1:8000',
  // apiUrl: 'https://devmesapi.performolabs.in',
  // wsUrl: 'wss://devmesapi.performolabs.in',
  EmailjsCred: {
    serviceId: 'service_m4uwwsb',
    templateId: 'template_63hqqv9',
    publicKey: 'uCmCs5mtxOFr9poVc'
  }
};
