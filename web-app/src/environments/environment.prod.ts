import packageInfo from '../../package.json';

export const environment = {
  appVersion: packageInfo.version,
  production: true,
  testing: false,
  // apiUrl: 'https://mock-data-api-nextjs.vercel.app',
  GoogleMapAPI: 'AIzaSyAChufWiMfwsmyX3Se1dRaN4t31z0xmIMo&v',
  env: 'production',
  apiUrl: 'https://devmesapi.performolabs.in',
  EmailjsCred: {
    serviceId: 'service_m4uwwsb',
    templateId: 'template_63hqqv9',
    publicKey: 'uCmCs5mtxOFr9poVc'
  }
};
