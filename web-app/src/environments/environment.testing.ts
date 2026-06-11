import packageInfo from '../../package.json';

export const environment = {
  production: false,
  testing: true,
  env: 'testing',
  apiUrl: 'https://devmesapi.performolabs.in',
  appVersion: packageInfo.version,
  GoogleMapAPI: 'AIzaSyAChufWiMfwsmyX3Se1dRaN4t31z0xmIMo&v',
  wsUrl: 'wss://devmesapi.performolabs.in',
  EmailjsCred: {
    serviceId: 'service_m4uwwsb',
    templateId: 'template_63hqqv9',
    publicKey: 'uCmCs5mtxOFr9poVc'
  }
};
