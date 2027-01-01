// Counts clicks on apps, downloads and purchases. No cookies, no visitor IDs.
(function () {
  var ENDPOINT = 'https://jamimo-clicks.jmrdesigns.workers.dev/';
  var SAME = { shadowlanternstudioii: 'shadow-lantern-studio' };
  function name(s) { s = (s || '').toLowerCase(); return SAME[s] || s; }
  var here = name(location.pathname.split('/')[1]);
  function classify(el) {
    if (el.tagName === 'ESP-WEB-INSTALL-BUTTON') return [here, 'install'];
    var u = new URL(el.href, location.href), p = u.pathname.split('/');
    if (u.hostname === 'buy.polar.sh') return [here, 'buy'];
    if (u.hostname === 'github.com' && p[1] === 'mikaelmoran' && p[2])
      return [name(p[2]), /\.mp4$/.test(u.pathname) ? 'film' : p[3] === 'releases' ? 'download' : 'github'];
    if (u.hostname === location.hostname || u.hostname === 'mikaelmoran.github.io') {
      var app = name(p[1]);
      if (p[2] === 'demo') return [app, 'demo'];
      if (app && app !== here) return [app, 'open'];
    }
  }
  function onClick(e) {
    try {
      if (e.type === 'auxclick' && e.button !== 1) return;
      var path = e.composedPath(), el = path.find(function (x) {
        return x.tagName === 'A' && x.href || x.tagName === 'ESP-WEB-INSTALL-BUTTON' && path.some(function (y) { return y.slot === 'activate'; });
      });
      var c = el && classify(el);
      if (c && c[0]) navigator.sendBeacon(ENDPOINT, c[0] + '|' + c[1]);
    } catch (_) {}
  }
  addEventListener('click', onClick, true);
  addEventListener('auxclick', onClick, true);
})();
