// mock-server.js -- JSONPlaceholder-style mock for practising k6 offline.
// Run:  node mock-server.js        (listens on http://localhost:8080)
// Then: k6 run -e BASE_URL=http://localhost:8080 script.js
// Endpoints: GET /posts, /posts/:id, /posts/:id/comments, /users, /users/:id, /todos,
//            POST /posts (201), PUT|PATCH /posts/:id, DELETE /posts/:id,
//            GET /slow?ms=300 (artificial delay), GET /flaky?rate=0.2 (random 500s)
//            POST /login {username,password} -> {token} (+ Set-Cookie)  [user: standard_user / secret_sauce]
//            GET /secure (needs "Authorization: Bearer <token>" or the session cookie)
//            GET /redirect (302 -> /posts/1), GET /status/:code, ANY /echo (returns method/headers/body)
const http = require('http');
const PORT = process.env.PORT || 8080;

const posts = Array.from({ length: 100 }, (_, i) => ({
  userId: Math.floor(i / 10) + 1, id: i + 1,
  title: 'post title ' + (i + 1), body: 'post body ' + (i + 1),
}));
const users = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1, name: 'User ' + (i + 1), username: 'user' + (i + 1), email: 'user' + (i + 1) + '@example.com',
}));
const todos = Array.from({ length: 200 }, (_, i) => ({
  userId: Math.floor(i / 20) + 1, id: i + 1, title: 'todo ' + (i + 1), completed: i % 3 === 0,
}));

function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const p = u.pathname.split('/').filter(Boolean);
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    const go = () => {
      if (p[0] === 'slow') return send(res, 200, { ok: true });
      if (p[0] === 'status') return send(res, Number(p[1]) || 200, { status: Number(p[1]) || 200 });
      if (p[0] === 'redirect') { res.writeHead(302, { Location: '/posts/1' }); return res.end(); }
      if (p[0] === 'echo') return send(res, 200, { method: req.method, headers: req.headers, body: raw });
      if (p[0] === 'login' && req.method === 'POST') {
        let d = {}; try { d = JSON.parse(raw || '{}'); } catch (e) {}
        if (d.username === 'standard_user' && d.password === 'secret_sauce') {
          const body = JSON.stringify({ token: 'tok-' + d.username });
          res.writeHead(200, { 'Content-Type': 'application/json', 'Set-Cookie': 'session=sess-' + d.username + '; Path=/' });
          return res.end(body);
        }
        return send(res, 401, { error: 'invalid credentials' });
      }
      if (p[0] === 'secure') {
        const okToken = (req.headers.authorization || '') === 'Bearer tok-standard_user';
        const okCookie = (req.headers.cookie || '').includes('session=sess-standard_user');
        return okToken || okCookie ? send(res, 200, { secret: 'data', user: 'standard_user' }) : send(res, 401, { error: 'unauthorized' });
      }
      if (p[0] === 'flaky') return send(res, Math.random() < Number(u.searchParams.get('rate') || 0.2) ? 500 : 200, { ok: true });
      if (p[0] === 'posts') {
        if (req.method === 'GET' && p.length === 1) {
          const uid = u.searchParams.get('userId');
          return send(res, 200, uid ? posts.filter((x) => x.userId === Number(uid)) : posts);
        }
        if (req.method === 'POST' && p.length === 1) {
          let d = {}; try { d = JSON.parse(raw || '{}'); } catch (e) { return send(res, 400, { error: 'bad json' }); }
          return send(res, 201, Object.assign({}, d, { id: 101 }));
        }
        const id = Number(p[1]);
        const item = posts.find((x) => x.id === id);
        if (!item) return send(res, 404, {});
        if (req.method === 'GET' && p[2] === 'comments') return send(res, 200, [{ postId: id, id: 1, email: 'a@b.c', body: 'c' }]);
        if (req.method === 'GET') return send(res, 200, item);
        if (req.method === 'PUT' || req.method === 'PATCH') {
          let d = {}; try { d = JSON.parse(raw || '{}'); } catch (e) {}
          return send(res, 200, Object.assign({}, item, d));
        }
        if (req.method === 'DELETE') return send(res, 200, {});
      }
      if (p[0] === 'users') {
        if (p.length === 1) return send(res, 200, users);
        const it = users.find((x) => x.id === Number(p[1]));
        return it ? send(res, 200, it) : send(res, 404, {});
      }
      if (p[0] === 'todos') return send(res, 200, todos);
      send(res, 404, { error: 'not found' });
    };
    const ms = p[0] === 'slow' ? Number(u.searchParams.get('ms') || 300) : 5 + Math.floor(Math.random() * 15);
    setTimeout(go, ms);
  });
}).listen(PORT, () => console.log('mock server on http://localhost:' + PORT));
