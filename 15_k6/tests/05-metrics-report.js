import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Rate, Trend } from 'k6/metrics';
import { BASE_URL } from '../lib/config.js';

const postsViewed = new Counter('posts_viewed');
const goodPostRate = new Rate('good_post_rate');
const detailTime = new Trend('post_detail_time', true);

export const options = {
  vus: 2,
  iterations: 10,
  summaryTrendStats: ['avg', 'med', 'p(90)', 'p(95)', 'p(99)', 'max'],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    posts_viewed: ['count>=10'],
    good_post_rate: ['rate>0.95'],
    post_detail_time: ['p(95)<300'],
  },
};

export default function () {
  const id = 1 + Math.floor(Math.random() * 100);
  const response = http.get(`${BASE_URL}/posts/${id}`, { tags: { name: 'post-detail' } });
  const ok = check(response, { 'post is returned': (r) => r.status === 200 && r.json('id') === id });
  postsViewed.add(1, { endpoint: 'post-detail' });
  goodPostRate.add(ok);
  detailTime.add(response.timings.duration);
  sleep(0.2);
}

export function handleSummary(data) {
  const metric = (name, stat) => data.metrics[name]?.values?.[stat];
  const report = {
    requests: metric('http_reqs', 'count'),
    errorRate: metric('http_req_failed', 'rate'),
    p95Ms: metric('http_req_duration', 'p(95)'),
    postsViewed: metric('posts_viewed', 'count'),
  };
  const html = `<!doctype html><title>k6 report</title><style>body{font:16px sans-serif;margin:2rem}td,th{padding:.5rem;border:1px solid #ddd}</style><h1>k6 Metrics Report</h1><table>${Object.entries(report).map(([key, value]) => `<tr><th>${key}</th><td>${value}</td></tr>`).join('')}</table>`;
  // k6 creates files but does not create parent directories for handleSummary output.
  return { 'metrics-summary.json': JSON.stringify(data, null, 2), 'metrics-summary.html': html };
}
