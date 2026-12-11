import exec from 'k6/execution';

export const options = { vus: 2, iterations: 4 };

console.log('init: loaded once per VU');

export function setup() {
  console.log('setup: runs once');
  return { token: 'training-token' };
}

export default function (data) {
  console.log(`default: vu=${exec.vu.idInTest} iteration=${exec.vu.iterationInInstance} token=${data.token}`);
}

export function teardown(data) {
  console.log(`teardown: ${JSON.stringify(data)}`);
}
