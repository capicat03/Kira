const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const azar = (a, b) => a + Math.random() * (b - a);
const azarDe = (l) => l[Math.floor(Math.random() * l.length)];
