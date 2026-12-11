import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL } from '../lib/config.js';

const type = __ENV.TYPE || 'smoke';
const scale = Number(__ENV.SCALE || 1);
const seconds = (value) => `${Math.max(1, Math.round(value * scale))}s`;
const profiles = {
  smoke: { executor: 'constant-vus', vus: 2, duration: seconds(30) },
  load: { executor: 'ramping-vus', startVUs: 0, stages: [{ duration: seconds(30), target: 10 }, { duration: seconds(60), target: 10 }, { duration: seconds(15), target: 0 }] },
  stress: { executor: 'ramping-vus', startVUs: 0, stages: [{ duration: seconds(20), target: 10 }, { duration: seconds(20), target: 20 }, { duration: seconds(15), target: 0 }] },
  spike: { executor: 'ramping-vus', startVUs: 0, stages: [{ duration: seconds(10), target: 5 }, { duration: seconds(3), target: 30 }, { duration: seconds(10), target: 30 }, { duration: seconds(3), target: 0 }] },
};
if (!profiles[type]) throw new Error(`Unknown TYPE=${type}. Use smoke, load, stress, or spike.`);

export const options = {
  scenarios: { [type]: profiles[type] },
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<800'], checks: ['rate>0.99'] },
};

export default function () {
  const response = http.get(`${BASE_URL}/posts/${1 + Math.floor(Math.random() * 100)}`, { tags: { name: 'post-detail' } });
  check(response, { 'status is 200': (r) => r.status === 200 });
  sleep(0.5);
}
