import http from 'k6/http';
import { BASE_URL } from './config.js';

const jsonParams = { headers: { 'Content-Type': 'application/json' } };

export function login(username = 'standard_user', password = 'secret_sauce') {
  return http.post(
    `${BASE_URL}/login`,
    JSON.stringify({ username, password }),
    { ...jsonParams, tags: { name: 'login' } },
  );
}

export function authHeaders(token) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

export function postJson(path, body, tags = {}) {
  return http.post(`${BASE_URL}${path}`, JSON.stringify(body), { ...jsonParams, tags });
}
