// Fallback pages of the orbit.klyra.cc App Links (ADR 0014). On /at/ the
// place is in the fragment (#<lat>,<lng>, never sent to this server); when it
// is two plain numbers in range, show a link to it on OpenStreetMap.
'use strict';
(function () {
  if (document.body.getAttribute('data-link') !== 'at') return;
  var hash;
  try {
    hash = decodeURIComponent(window.location.hash.slice(1));
  } catch (e) {
    return;
  }
  var num = '([+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?)';
  var m = new RegExp('^' + num + ',' + num + '$').exec(hash);
  if (!m) return;
  var lat = Number(m[1]);
  var lng = Number(m[2]);
  if (!isFinite(lat) || !isFinite(lng) ||
      lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return;
  }
  var link = document.getElementById('osm');
  var row = document.getElementById('osm-row');
  if (!link || !row) return;
  // Plain decimals (no exponent), 6 places: about 0.1 m. In the fragment
  // only, so the place is not sent to openstreetmap.org as a query.
  var la = String(Number(lat.toFixed(6)));
  var ln = String(Number(lng.toFixed(6)));
  link.href = 'https://www.openstreetmap.org/#map=15/' + la + '/' + ln;
  row.hidden = false;
})();
