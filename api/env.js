const trimTrailingSlash = (value) => value?.replace(/\/+$/, '');

export const ENVIRONMENTS = {
  test: trimTrailingSlash(process.env.TEST_BASE_URL),
  stage: trimTrailingSlash(process.env.STAGE_BASE_URL)
};

export const CURRENT_ENV = process.env.TEST_ENV || 'test';
export const API_VERSION = process.env.API_VERSION || 'v5';

if (!ENVIRONMENTS[CURRENT_ENV]) {
  throw new Error('Configure TEST_ENV and its URL for an authorized test or staging environment.');
}
