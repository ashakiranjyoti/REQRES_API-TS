// config/index.ts
// Chooses environment configuration based on TEST_ENV.
// This is what `playwright.config.ts` imports to get the baseURL.

import devConfig from './dev.config';
import qaConfig from './qa.config';
import { EnvConfig } from './types';

// TEST_ENV can be set from npm scripts or CI (dev | qa)
const env: string = process.env.TEST_ENV || 'dev';

let selectedConfig: EnvConfig;

switch (env) {
  case 'qa':
    selectedConfig = qaConfig;
    break;
  case 'dev':
  default:
    selectedConfig = devConfig;
    break;
}

// Helpful console log so you can see which env is loaded in CI/local runs
// when Playwright starts up.
console.log(`[CONFIG] Loaded environment: ${selectedConfig.envName}`);

export default selectedConfig;
