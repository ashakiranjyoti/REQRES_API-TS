// config/dev.config.ts
// Dev environment configuration for ReqRes API

import { EnvConfig } from './types';

const devConfig: EnvConfig = {
  envName: 'dev',
  baseURL: 'https://reqres.in/api',
};

export default devConfig;
