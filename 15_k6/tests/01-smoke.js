import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, withThresholds } from '../lib/config.js';

export const options = {
  vus: Number(__ENV.VUS || 3),
  duration: __ENV.DURATION || '10s',
  thresholds: withThresholds({ http_req_duration: ['p(95)<500'] }),
};

export default function () {
  const response = http.get(`${BASE_URL}/posts/1`, { tags: { name: 'post-detail' } });
  check(response, {
    'status is 200': (r) => r.status === 200,
    'post id is 1': (r) => r.json('id') === 1,
  });
  sleep(1);
}
