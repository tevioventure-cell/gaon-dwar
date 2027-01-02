/* phone calendar feed: /cal/<hi|en>-<which vrats>-<eve|day|no>.ics
   t festivals, e ekadashi, p pradosh, s shivratri, u purnima, a amavasya, k sankashti, v vinayak chaturthi */
var D = require('./_cal.json');
var N = D.names, ORDER = 'tepsuakv';
function esc(s) { return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function fold(s) {
  var o = [], b = '', n = 0;
  Array.from(s).forEach(function (c) { var l = Buffer.byteLength(c); if (n + l > 73) { o.push(b); b = ' '; n = 1; } b += c; n += l; });
  o.push(b); return o.join('\r\n');
}
function ymd(d, add) { var x = new Date(Date.UTC(D.year, +d.slice(0, 2) - 1, +d.slice(3) + add)); return x.toISOString().slice(0, 10).replace(/-/g, ''); }
function build(key) {
  var m = /^(hi|en)-([tepsuakv]{1,8})-(eve|day|no)$/.exec(key || '');
  if (!m) return null;
  var en = m[1] === 'en', set = ORDER.split('').filter(function (c) { return m[2].indexOf(c) > -1; }), rem = m[3];
  var title = 'GaonDwar: ' + (set.length === 8 ? (en ? 'Vrats and festivals' : 'व्रत और त्योहार') : set.map(function (c) { return N[c][en ? 1 : 0]; }).join(', ')) + ' ' + D.year;
  var o = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GaonDwar//Panchang ' + D.year + '//' + m[1].toUpperCase(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + esc(title), 'X-WR-TIMEZONE:Asia/Kolkata', 'REFRESH-INTERVAL;VALUE=DURATION:P7D', 'X-PUBLISHED-TTL:P7D'];
  D.e.forEach(function (x) {
    /* x: date, code, also-counts-as, hindi, english, puja page, note hindi, note english */
    if (set.indexOf(x[1]) < 0 && !(x[2] && set.indexOf(x[2]) > -1)) return;
    var name = en ? x[4] : x[3], note = en ? x[7] : x[6], link = 'https://gaondwar.in/' + (en ? 'en/' : '') + (x[5] ? 'puja/' + x[5] + '/' : 'panchang/');
    o.push('BEGIN:VEVENT', 'UID:' + D.year + '-' + x[0] + '-' + x[1] + '-' + x[8] + '@gaondwar.in', 'DTSTAMP:' + D.stamp, 'DTSTART;VALUE=DATE:' + ymd(x[0], 0), 'DTEND;VALUE=DATE:' + ymd(x[0], 1), 'SUMMARY:' + esc(name), 'DESCRIPTION:' + esc((note ? note + '\n' : '') + (x[5] ? (en ? 'Puja vidhi: ' : 'पूजा विधि: ') : (en ? 'Panchang: ' : 'पंचांग: ')) + link), 'URL:' + link, 'TRANSP:TRANSPARENT');
    if (rem !== 'no') o.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc((rem === 'eve' ? (en ? 'Tomorrow: ' : 'कल: ') : (en ? 'Today: ' : 'आज: ')) + name), 'TRIGGER:' + (rem === 'eve' ? '-PT5H' : 'PT6H'), 'END:VALARM');
    o.push('END:VEVENT');
  });
  o.push('END:VCALENDAR');
  return o.map(fold).join('\r\n') + '\r\n';
}
module.exports = function (req, res) {
  var k = (req.query && req.query.k) || '', s = build(k);
  if (!s) { res.statusCode = 404; res.setHeader('Content-Type', 'text/plain; charset=utf-8'); return res.end('Calendar not found'); }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'inline; filename="gaondwar-' + k + '.ics"');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end(s);
};
module.exports.build = build;
