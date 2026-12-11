export const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';
export const SITE_URL = __ENV.SITE_URL || 'http://localhost:8090';

export const baseThresholds = {
  http_req_failed: ['rate<0.01'],
  checks: ['rate>0.99'],
};

export function withThresholds(extra = {}) {
  return { ...baseThresholds, ...extra };
}
