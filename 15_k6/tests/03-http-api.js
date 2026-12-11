import http from 'k6/http';
import { check, group, sleep } from 'k6';
import exec from 'k6/execution';
import { BASE_URL, withThresholds } from '../lib/config.js';
import { authHeaders, login, postJson } from '../lib/api.js';

export const options = {
  vus: 3,
  iterations: 9,
  thresholds: withThresholds({ http_req_duration: ['p(95)<500'] }),
};

export function setup() {
  const response = login();
  if (response.status !== 200 || !response.json('token')) exec.test.abort(`login failed: ${response.status}`);
  return { token: response.json('token') };
}

export default function (data) {
  group('authenticated read', () => {
    const response = http.get(`${BASE_URL}/secure`, { ...authHeaders(data.token), tags: { name: 'secure' } });
    check(response, { 'secure endpoint returns user': (r) => r.status === 200 && r.json('user') === 'standard_user' });
  });

  group('batch read', () => {
    const [post, user] = http.batch([['GET', `${BASE_URL}/posts/1`], ['GET', `${BASE_URL}/users/1`]]);
    check(post, { 'post is 200': (r) => r.status === 200 });
    check(user, { 'user is 200': (r) => r.status === 200 });
  });

  group('create post', () => {
    const response = postJson('/posts', { title: 'from k6', body: 'practice', userId: 1 }, { name: 'create-post' });
    check(response, { 'created is 201': (r) => r.status === 201 && !!r.json('id') });
  });

  group('expected negative case', () => {
    const response = http.get(`${BASE_URL}/posts/9999`, { responseCallback: http.expectedStatuses(404) });
    check(response, { 'missing post is 404': (r) => r.status === 404 });
  });
  sleep(0.5);
}
