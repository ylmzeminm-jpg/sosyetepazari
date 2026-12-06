// Sosyete Pazarı yönetim uygulaması: önbellek YOK (panel her zaman güncel açılır), sadece kurulabilirlik için.
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){e.respondWith(fetch(e.request))});
