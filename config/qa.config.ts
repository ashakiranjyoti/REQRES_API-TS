// config/qa.config.ts
// QA/staging environment configuration for ReqRes API
// (Same URL as dev here, but split for real-world flexibility.)

import { EnvConfig } from './types';

const qaConfig: EnvConfig = {
  envName: 'qa',
  baseURL: 'https://reqres.in/api',
};

export default qaConfig;
