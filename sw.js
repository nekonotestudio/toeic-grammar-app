const CACHE = 'toeicgrammar-v1';
const ASSETS = [
  '/toeic-grammar-app/',
  '/toeic-grammar-app/index.html',
  '/toeic-grammar-app/questions.js',
  '/toeic-grammar-app/questions2.js',
  '/toeic-grammar-app/manifest.json',
  '/toeic-grammar-app/icon-192.png',
  '/toeic-grammar-app/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request))); });
