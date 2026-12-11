import http from 'k6/http';
import { check, group } from 'k6';
import { SharedArray } from 'k6/data';
import exec from 'k6/execution';
import { BASE_URL, withThresholds } from '../lib/config.js';

const ids = new SharedArray('post ids', () => JSON.parse(open('../data/ids.json')));

export const options = {
  vus: 2,
  iterations: 6,
  tags: { course: 'k6-lab', phase: 'core' },
  thresholds: withThresholds({
    'http_req_duration{group:::list}': ['p(95)<500'],
    'http_req_duration{name:post-detail}': ['p(95)<500'],
  }),
};

export default function () {
  group('list', () => {
    const response = http.get(`${BASE_URL}/posts`, { tags: { kind: 'read', name: 'list-posts' } });
    check(response, { 'list is non-empty': (r) => r.status === 200 && r.json().length > 0 });
  });

  group('detail', () => {
    const id = ids[exec.scenario.iterationInTest % ids.length].id;
    const response = http.get(`${BASE_URL}/posts/${id}`, { tags: { kind: 'read', name: 'post-detail' } });
    check(response, { 'detail matches requested id': (r) => r.status === 200 && r.json('id') === id });
  });
}
