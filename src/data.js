var SUBJECTS = [], QUESTIONS = [], SIMPLE = {}, NOTES = {}, FIGS = {}, LESSONS = {};
(function(){ var push = QUESTIONS.push; QUESTIONS.push = function(q){ if (window._nf) { q.fig = window._nf; window._nf = null; } window._lastQ = q; return push.apply(this, arguments); }; window.F = function(k){ window._nf = k; }; })();
(function(){
  var n = 0;
  function h(s){ var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); }
  window.P = function(s, c, src, q, o, a, e, notes){ QUESTIONS.push({ id:'P:' + src, s:s, c:c, src:src, prof:true, q:q, o:o, a:a, e:e, notes:notes || null, order:n++ }); };
  window.L = function(s, c, q, items, need, tip, src){ QUESTIONS.push({ id:(src ? 'P:' + src : s + ':L' + h(q)), s:s, c:c, src:src || null, prof:!!src, t:'list', q:q, o:items, need:need, e:tip, order:n++ }); };
  window.M = function(s, c, q, o, good, e, notes){ QUESTIONS.push({ id:s + ':M' + h(q), s:s, c:c, prof:false, t:'multi', q:q, o:o, good:good, e:e, notes:notes || null, order:n++ }); };
  window.O = function(s, c, q, ans, tip){ QUESTIONS.push({ id:s + ':O' + h(q), s:s, c:c, prof:false, t:'open', q:q, o:[ans], e:tip, order:n++ }); };
  window.E = function(s, c, q, items, need, model, tip){ QUESTIONS.push({ id:s + ':E' + h(q), s:s, c:c, prof:false, t:'list', essay:true, q:q, o:items, need:need, model:model, e:tip, order:n++ }); };
  window.Q = function(s, c, q, o, e){ QUESTIONS.push({ id:s + ':' + h(q), s:s, c:c, prof:false, q:q, o:o, a:0, e:e, order:n++ }); };
  // Exercices de code interactifs
  window.CODE = function(s, c, q, code, o, e){ QUESTIONS.push({ id:s + ':K' + h(q + code), s:s, c:c, prof:false, q:q, code:code, o:o, a:0, e:e, order:n++ }); };
  window.FILL = function(s, c, q, code, blanks, e, why){ QUESTIONS.push({ id:s + ':F' + h(q + code), s:s, c:c, prof:false, t:'fill', q:q, code:code, blanks:blanks.map(function(b){ return { a:b[0], o:b.slice() }; }), o:[], e:e, why:why || null, order:n++ }); };
  window.ORDER = function(s, c, q, lines, e, extra){ QUESTIONS.push({ id:s + ':R' + h(q + lines.join('|')), s:s, c:c, prof:false, t:'order', q:q, lines:lines, extra:extra || [], o:[], e:e, order:n++ }); };
  window.TYPE = function(s, c, q, code, ans, e, hint){ QUESTIONS.push({ id:s + ':T' + h(q + code), s:s, c:c, prof:false, t:'type', q:q, code:code, ans:ans, o:[], e:e, hint:hint || null, order:n++ }); };
  window.DIAG = function(s, c, q, fig, answers, e, extra, why){ QUESTIONS.push({ id:s + ':D' + h(q + fig + answers.join('|')), s:s, c:c, prof:false, t:'diag', q:q, fig:fig, ans:answers, extra:extra || [], o:[], e:e, why:why || null, order:n++ }); };
  window.SORT = function(s, c, q, buckets, items, e){ QUESTIONS.push({ id:s + ':S' + h(q + items.map(function(i){ return i[0]; }).join('|')), s:s, c:c, prof:false, t:'sort', q:q, buckets:buckets, items:items.map(function(i){ return { t:i[0], b:i[1] }; }), o:[], e:e, order:n++ }); };
  window.INFO = function(title, html){ return { t:'info', id:'info:' + h(title + html), title:title, html:html, o:[] }; };
  window.LESSON = function(c, title, steps){ LESSONS[c] = { title:title, steps:steps }; };
  ['P','L','M','O','Q','E','CODE','FILL','ORDER','TYPE','DIAG','SORT'].forEach(function(k){ var f = window[k]; window[k] = function(){ f.apply(this, arguments); return window._lastQ; }; });
})();
