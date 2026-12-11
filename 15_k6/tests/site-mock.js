// site-mock.js -- tiny SauceDemo-like web shop for practising k6 browser tests OFFLINE.
// Run:  node site-mock.js      (listens on http://localhost:8090)
// Selectors follow the same data-test / id conventions as https://www.saucedemo.com/
// (the real site stays the reference -- check selectors with DevTools if it changes).
// Users: standard_user | locked_out_user | problem_user   password: secret_sauce
const http = require('http');
const PORT = process.env.SITE_PORT || 8090;

const items = [
  ['sauce-labs-backpack', 'Sauce Labs Backpack', 29.99],
  ['sauce-labs-bike-light', 'Sauce Labs Bike Light', 9.99],
  ['sauce-labs-bolt-t-shirt', 'Sauce Labs Bolt T-Shirt', 15.99],
  ['sauce-labs-fleece-jacket', 'Sauce Labs Fleece Jacket', 49.99],
];

const page = (title, body, script) => `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
<style>body{font-family:sans-serif;margin:2rem}.inventory_item{border:1px solid #ccc;padding:8px;margin:6px;display:inline-block;width:200px}
.error-message-container{color:#c00}</style></head><body>${body}<script>${script || ''}</script></body></html>`;

const loginPage = page('Swag Labs', `<h1 class="login_logo">Swag Labs</h1>
<form id="f"><input id="user-name" data-test="username" placeholder="Username"><br>
<input id="password" data-test="password" type="password" placeholder="Password"><br>
<div class="error-message-container"><h3 data-test="error" id="err"></h3></div>
<input type="submit" id="login-button" data-test="login-button" value="Login"></form>`,
`document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();
 var u=document.getElementById('user-name').value,p=document.getElementById('password').value;
 if(u==='locked_out_user'&&p==='secret_sauce'){document.getElementById('err').textContent='Epic sadface: Sorry, this user has been locked out.';return}
 if((u==='standard_user'||u==='problem_user')&&p==='secret_sauce'){sessionStorage.setItem('user',u);sessionStorage.setItem('cart','[]');location.href='/inventory.html';return}
 document.getElementById('err').textContent='Epic sadface: Username and password do not match any user in this service';});`);

const inventoryPage = page('Swag Labs', `<div class="header"><span class="title">Products</span> <a class="shopping_cart_link" href="/cart.html">Cart <span class="shopping_cart_badge" id="badge"></span></a></div><div id="list"></div>`,
`var items=${JSON.stringify(items)};if(!sessionStorage.getItem('user'))location.href='/';
function cart(){return JSON.parse(sessionStorage.getItem('cart')||'[]')}
function draw(){var c=cart(),h='';items.forEach(function(i){var inC=c.indexOf(i[0])>=0;
 h+='<div class="inventory_item"><div class="inventory_item_name">'+i[1]+'</div><div class="inventory_item_price">$'+i[2]+'</div>'+
 '<button data-test="'+(inC?'remove-':'add-to-cart-')+i[0]+'" onclick="tog(\\''+i[0]+'\\')">'+(inC?'Remove':'Add to cart')+'</button></div>'});
 document.getElementById('list').innerHTML=h;document.getElementById('badge').textContent=c.length||''}
function tog(id){var c=cart(),k=c.indexOf(id);if(k>=0)c.splice(k,1);else c.push(id);sessionStorage.setItem('cart',JSON.stringify(c));draw()}draw();`);

const cartPage = page('Swag Labs', `<span class="title">Your Cart</span><div id="list"></div><button data-test="checkout" onclick="location.href='/checkout-step-one.html'">Checkout</button>`,
`var items=${JSON.stringify(items)};var c=JSON.parse(sessionStorage.getItem('cart')||'[]');
document.getElementById('list').innerHTML=c.map(function(id){var i=items.filter(function(x){return x[0]===id})[0];return '<div class="cart_item"><span class="inventory_item_name">'+i[1]+'</span></div>'}).join('');`);

const stepOne = page('Swag Labs', `<span class="title">Checkout: Your Information</span><br>
<input data-test="firstName" placeholder="First Name"><br><input data-test="lastName" placeholder="Last Name"><br><input data-test="postalCode" placeholder="Zip/Postal Code"><br>
<button data-test="continue" onclick="location.href='/checkout-complete.html'">Continue</button>`);

const complete = page('Swag Labs', `<span class="title">Checkout: Complete!</span><h2 class="complete-header">Thank you for your order!</h2>`);

const routes = { '/': loginPage, '/inventory.html': inventoryPage, '/cart.html': cartPage, '/checkout-step-one.html': stepOne, '/checkout-complete.html': complete };
http.createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  // Browsers request this automatically; returning 204 keeps browser request metrics clean.
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (routes[p]) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(routes[p]); }
  res.writeHead(404); res.end('not found');
}).listen(PORT, () => console.log('site mock on http://localhost:' + PORT));
