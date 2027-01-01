// Física Quest UNC · instalación como app (PWA): service worker, botón "Instalar" y aviso de actualización.
(function () {
'use strict';
const $ = id => document.getElementById(id);
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// Botón Instalar (Chrome, Edge, Android): aparece solo cuando el navegador ofrece instalar.
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('installBtn').hidden = false });
$('installBtn').addEventListener('click', async () => {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice;
  deferred = null; $('installBtn').hidden = true;
});
addEventListener('appinstalled', () => { $('installBtn').hidden = true; $('installTip').hidden = true });

// iPhone y iPad no tienen botón: se explica cómo agregarla a la pantalla de inicio.
if (ios && !standalone) $('installTip').hidden = false;

// Service worker (solo con http/https; abriendo el archivo directo no hay modo offline).
if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
// En la primera visita no hay nada que actualizar: recargar sacaría al jugador de donde está.
let primera = !navigator.serviceWorker.controller, reloading = primera;
navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloading) { reloading = true; location.reload() } else if (primera) reloading = primera = false });
navigator.serviceWorker.register('sw.js').then(reg => {
  const offer = w => {
    $('updBar').hidden = false;
    $('updBtn').onclick = () => w.postMessage('skipWaiting');
  };
  if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const w = reg.installing;
    w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w) });
  });
}).catch(() => {});
})();
