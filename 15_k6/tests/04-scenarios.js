import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../lib/config.js';
import { postJson } from '../lib/api.js';

export const options = {
  scenarios: {
    browse: {
      executor: 'constant-vus', vus: 2, duration: '5s', exec: 'browse',
      tags: { flow: 'browse' },
    },
    checkout: {
      executor: 'constant-arrival-rate', rate: 3, timeUnit: '1s', duration: '4s', startTime: '1s',
      preAllocatedVUs: 2, maxVUs: 10, exec: 'checkout', tags: { flow: 'checkout' },
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
    'http_req_duration{scenario:browse}': ['p(95)<300'],
    'http_req_duration{scenario:checkout}': ['p(95)<300'],
    dropped_iterations: ['count==0'],
  },
};

export function browse() {
  const response = http.get(`${BASE_URL}/posts/${1 + Math.floor(Math.random() * 100)}`, { tags: { name: 'post-detail' } });
  check(response, { 'browse is 200': (r) => r.status === 200 });
}

export function checkout() {
  const response = postJson('/posts', { title: 'order', userId: 1 }, { name: 'create-order' });
  check(response, { 'checkout is 201': (r) => r.status === 201 });
}
