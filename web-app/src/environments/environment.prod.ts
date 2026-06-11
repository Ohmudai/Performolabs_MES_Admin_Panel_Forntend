import packageInfo from '../../package.json';

export const environment = {
  production: true,
  testing: false,
  env: 'production',
  apiUrl: 'https://mesapi.performolabs.com',
  appVersion: packageInfo.version,
  GoogleMapAPI: 'AIzaSyAChufWiMfwsmyX3Se1dRaN4t31z0xmIMo&v',
  wsUrl: 'wss://mesapi.performolabs.com',
  EmailjsCred: {
    serviceId: 'service_m4uwwsb',
    templateId: 'template_63hqqv9',
    publicKey: 'uCmCs5mtxOFr9poVc'
  }
};
