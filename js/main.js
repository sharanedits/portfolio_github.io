// Live local-time clock (hero, right meta slot)
(function () {
  var clock = document.getElementById('live-clock');
  if (!clock) return;

  function tick() {
    var now = new Date();
    var h = now.getHours();
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    var pad = function (n) { return String(n).padStart(2, '0'); };
    clock.textContent = pad(h) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds()) + ' ' + ampm;
  }

  tick();
  setInterval(tick, 1000);
})();
