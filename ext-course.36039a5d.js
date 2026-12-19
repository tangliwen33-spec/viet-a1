/* 越词斩 · 扩展课程模块 v1.1 */
(function(){
  'use strict';
  if(window.__VA_EXT_COURSE_V1__) return;
  window.__VA_EXT_COURSE_V1__ = true;

  var INDEX_URL = 'data/ext-index.json';
  var NS = 'yuecizhan.ext.v1.';
  var K_PROG = NS + 'progress';
  var K_SESS = NS + 'session';
  var K_UI   = NS + 'ui';

  var CFG = {
    BATCH_SIZE: 60,
    ROUND_SIZE: 20,
    OPT_COUNT: 4,
    MIX_LISTEN_RATIO: 0.5,
    RETRY_GAP: 3,
    RETRY_MAX: 2,
    SKIP_MAX: 2
  };

  var IC_PATHS = {
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    chev: '<polyline points="6 9 12 15 18 9"/>',
    chevL: '<polyline points="15 18 9 12 15 6"/>',
    chevR: '<polyline points="9 18 15 12 9 6"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    skip: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    slash: '<circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/>',
    alert: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.4-3.6 4.2-5.4 8-5.4s6.6 1.8 8 5.4"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9"/><path d="m16 7 3 3"/>',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7"/>',
    tag: '<path d="M12 2H2v10l9.3 9.3a1 1 0 0 0 1.4 0l6.6-6.6a1 1 0 0 0 0-1.4Z"/><circle cx="7" cy="7" r="1"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    cloudSun: '<path d="M12 2v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="M20 12h2"/><path d="M15.9 10.5A4 4 0 0 0 8.5 9.2"/><path d="M13 22H7a5 5 0 0 1-.5-10A4.5 4.5 0 0 1 15 11h1a3.5 3.5 0 0 1 0 7h-3"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    heartPulse: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M3.2 12H9.5l1.5-2 2 4 1.5-2h5.3"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M8 10h.01M16 10h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    landmark: '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>'
  };
  function ic(name, cls){
    var p = IC_PATHS[name] || IC_PATHS.layers;
    return '<svg class="' + (cls || 'ext-ico') + '" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  }
  function escH(s){
    return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
    });
  }
  function isPlainObj(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function stripViKey(s){
    var t = String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return t.replace(/[đĐ]/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function parseIdNum(id){
    var m = /^ext-(\d+)$/.exec(String(id || ''));
    return m ? parseInt(m[1], 10) : -1;
  }
  function isNonPracticeWord(w){
    if(!w || !w.mk) return false;
    return w.mk === '专名' || w.mk.indexOf('构词单字/残片') === 0;
  }
  function canSpeakWord(w){
    if(!w || !w.vi) return false;
    return /[a-zA-Z\u00C0-\u1EF9]/.test(String(w.vi));
  }
  function shuffleArr(arr){
    var a = arr.slice();
    for(var i = a.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function meaningTokens(zh){
    return String(zh || '').toLowerCase()
      .replace(/[（(][^）)]*[）)]/g, ' ')
      .split(/[、，,；;\/|]+/)
      .map(function(x){ return x.trim(); })
      .filter(Boolean);
  }
  function meaningsOverlap(z1, z2){
    if(!z1 || !z2) return false;
    if(z1.trim() === z2.trim()) return true;
    var a = meaningTokens(z1), b = meaningTokens(z2);
    for(var i = 0; i < a.length; i++){
      for(var j = 0; j < b.length; j++){
        if(a[i] === b[j]) return true;
      }
    }
    return false;
  }
  function toast(msg){
    if(typeof window.showToast === 'function') window.showToast(msg);
  }

  /* 本地存储与半损坏强防御 */
  var storageDegraded = false;
  var storageMsg = '';
  function markDegraded(msg){
    storageDegraded = true;
    storageMsg = msg || '本地存储不可用或部分进度已损坏，已自动恢复默认状态，不影响正常学习。';
  }
  function safeGetJson(key, fallback){
    try{
      var raw = localStorage.getItem(key);
      if(!raw) return fallback;
      var parsed = JSON.parse(raw);
      if(!isPlainObj(parsed)) throw new Error('corrupt');
      return parsed;
    }catch(e){
      markDegraded('本地进度数据损坏或存储受限，已自动降级恢复，不影响正常学习。');
      return fallback;
    }
  }
  function safeSetJson(key, val){
    try{
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    }catch(e){
      markDegraded('本地存储空间不足或处于无痕模式，当前进度仅本次会话有效。');
      return false;
    }
  }
  function strArr(v){
    return Array.isArray(v) ? v.filter(function(x){ return typeof x === 'string' && x; }) : [];
  }
  function nonNegInt(v){
    return (typeof v === 'number' && isFinite(v) && v >= 0) ? Math.floor(v) : 0;
  }
  function numMap(obj){
    var out = {};
    if(!isPlainObj(obj)) return out;
    for(var k in obj){
      if(Object.prototype.hasOwnProperty.call(obj, k)){
        var n = nonNegInt(obj[k]);
        if(n > 0) out[k] = n;
      }
    }
    return out;
  }
  function sanitizeProg(p){
    var out = { v: 1, mastered: {}, favs: {}, meta: {} };
    if(!isPlainObj(p) || p.v !== 1) return out;
    if(isPlainObj(p.mastered)){
      for(var m in p.mastered){
        if(Object.prototype.hasOwnProperty.call(p.mastered, m) && p.mastered[m] && parseIdNum(m) > 0) out.mastered[m] = 1;
      }
    }
    if(isPlainObj(p.favs)){
      for(var f in p.favs){
        if(Object.prototype.hasOwnProperty.call(p.favs, f) && p.favs[f] && parseIdNum(f) > 0) out.favs[f] = 1;
      }
    }
    if(isPlainObj(p.meta)){
      for(var k in p.meta){
        if(Object.prototype.hasOwnProperty.call(p.meta, k) && Array.isArray(p.meta[k]) && p.meta[k].length >= 3){
          out.meta[k] = [String(p.meta[k][0] || ''), String(p.meta[k][1] || ''), String(p.meta[k][2] || '')];
        }
      }
    }
    return out;
  }
  function sanitizeSession(s){
    if(!s) return null;
    try{
      if(!isPlainObj(s) || s.v !== 1) throw new Error('bad-v');
      if(!isPlainObj(s.source)) throw new Error('bad-src');
      var st = s.source.type, sk = s.source.key, stitle = s.source.title;
      if((st !== 'level' && st !== 'theme' && st !== 'scene') || typeof sk !== 'string' || !sk) throw new Error('bad-src-field');
      var shards = strArr(s.source.shards);
      if(!shards.length) throw new Error('bad-shards');
      if(!Array.isArray(s.queue) || !s.queue.length) throw new Error('bad-queue');
      var cleanQueue = [];
      for(var i = 0; i < s.queue.length; i++){
        var q = s.queue[i];
        if(isPlainObj(q) && typeof q.id === 'string' && parseIdNum(q.id) > 0){
          cleanQueue.push({ id: q.id, qMode: q.qMode === 'listen' ? 'listen' : 'word', isRetry: !!q.isRetry });
        }
      }
      if(!cleanQueue.length) throw new Error('empty-queue');
      var rawPos = s.pos;
      if(typeof rawPos !== 'number' || !isFinite(rawPos) || rawPos < 0 || Math.floor(rawPos) !== rawPos) throw new Error('bad-pos');
      if(rawPos > cleanQueue.length) throw new Error('pos-oob');
      var pos = rawPos;
      var mode = (s.mode === 'word' || s.mode === 'listen' || s.mode === 'mix') ? s.mode : 'mix';
      var rawStats = isPlainObj(s.stats) ? s.stats : {};
      return {
        v: 1,
        source: { type: st, key: sk, title: typeof stitle === 'string' && stitle ? stitle : sk, shards: shards },
        mode: mode,
        queue: cleanQueue,
        pos: pos,
        stats: {
          answered: nonNegInt(rawStats.answered),
          correct: nonNegInt(rawStats.correct),
          mastered: nonNegInt(rawStats.mastered),
          newFavIds: strArr(rawStats.newFavIds),
          seenIds: strArr(rawStats.seenIds),
          unresolvedIds: strArr(rawStats.unresolvedIds),
          overLimitIds: strArr(rawStats.overLimitIds)
        },
        retryCounts: numMap(s.retryCounts),
        skipCounts: numMap(s.skipCounts),
        ts: nonNegInt(s.ts) || Date.now()
      };
    }catch(e){
      markDegraded('检测到未完成练习存档半损坏，已安全清理该存档（已掌握与收藏记录未受影响）。');
      try{ localStorage.removeItem(K_SESS); }catch(err){}
      return null;
    }
  }

  var store = {
    prog: { v: 1, mastered: {}, favs: {}, meta: {} },
    ui: { v: 1, tab: 'levels', openThemeGroups: null, openSceneGroups: null },
    session: null
  };
  (function loadStore(){
    var p = safeGetJson(K_PROG, null);
    if(p) store.prog = sanitizeProg(p);
    var u = safeGetJson(K_UI, null);
    if(isPlainObj(u) && u.v === 1){
      if(u.tab === 'levels' || u.tab === 'themes' || u.tab === 'scenes') store.ui.tab = u.tab;
      if(Array.isArray(u.openThemeGroups)) store.ui.openThemeGroups = strArr(u.openThemeGroups);
      if(Array.isArray(u.openSceneGroups)) store.ui.openSceneGroups = strArr(u.openSceneGroups);
    }
    var rawS = safeGetJson(K_SESS, null);
    if(rawS !== null) store.session = sanitizeSession(rawS);
  })();

  function saveProg(){ safeSetJson(K_PROG, store.prog); }
  function saveUi(){ safeSetJson(K_UI, store.ui); }
  function saveSession(){
    if(store.session) safeSetJson(K_SESS, store.session);
    else { try{ localStorage.removeItem(K_SESS); }catch(e){} }
  }

  /* 数据索引与分片懒加载 */
  var extIndex = null, indexPromise = null, indexError = '';
  var shardCache = {}, shardPromises = {}, wordById = {};

  function loadIndex(force){
    if(extIndex && !force) return Promise.resolve(extIndex);
    if(indexPromise && !force) return indexPromise;
    indexError = '';
    indexPromise = fetch(INDEX_URL, { cache: 'no-cache' })
      .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(data){
        if(!data || !Array.isArray(data.levels) || !isPlainObj(data.shards)) throw new Error('索引格式无效');
        extIndex = data;
        if(store.ui.openThemeGroups === null && data.themeGroups && data.themeGroups.length) store.ui.openThemeGroups = [data.themeGroups[0].id];
        if(store.ui.openSceneGroups === null && data.sceneGroups && data.sceneGroups.length) store.ui.openSceneGroups = [data.sceneGroups[0].id];
        return data;
      })
      .catch(function(err){
        indexPromise = null;
        indexError = (err && err.message) ? err.message : '加载失败';
        throw err;
      });
    return indexPromise;
  }

  function loadShard(skey){
    if(shardCache[skey]) return Promise.resolve(shardCache[skey]);
    if(shardPromises[skey]) return shardPromises[skey];
    var meta = extIndex && extIndex.shards && extIndex.shards[skey];
    if(!meta || !meta.file) return Promise.reject(new Error('未知分片 ' + skey));
    shardPromises[skey] = fetch(meta.file)
      .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(data){
        var items = (data && Array.isArray(data.items)) ? data.items : [];
        shardCache[skey] = items;
        for(var i = 0; i < items.length; i++){
          var w = items[i];
          wordById[w.id] = w;
          if(store.prog.mastered[w.id]) store.prog.meta[w.id] = [w.lv, w.th, w.sc];
        }
        return items;
      })
      .catch(function(err){ delete shardPromises[skey]; throw err; });
    return shardPromises[skey];
  }

  function loadShards(keys){
    var uniq = [];
    (keys || []).forEach(function(k){ if(uniq.indexOf(k) === -1) uniq.push(k); });
    return Promise.all(uniq.map(loadShard)).then(function(lists){
      var all = [];
      for(var i = 0; i < lists.length; i++) all = all.concat(lists[i]);
      return all;
    });
  }

  function countDynamicTotal(){
    return extIndex ? extIndex.levels.reduce(function(s, lv){ return s + (lv.count || 0); }, 0) : 0;
  }
  function countThemeClasses(){
    return (extIndex && Array.isArray(extIndex.themeGroups))
      ? extIndex.themeGroups.reduce(function(s, g){ return s + (g.themeCount || (Array.isArray(g.items) ? g.items.length : 0)); }, 0) : 0;
  }
  function countSceneClasses(){
    return (extIndex && Array.isArray(extIndex.sceneGroups))
      ? extIndex.sceneGroups.reduce(function(s, g){ return s + (g.sceneCount || (Array.isArray(g.items) ? g.items.length : 0)); }, 0) : 0;
  }
  function countMasteredInLevel(lv){
    var cnt = 0, min = lv.idMin, max = lv.idMax, m = store.prog.mastered;
    for(var id in m){
      if(!Object.prototype.hasOwnProperty.call(m, id) || !m[id]) continue;
      var num = parseIdNum(id);
      if(num >= min && num <= max) cnt++;
    }
    return Math.min(cnt, lv.count);
  }
  function countMasteredTotal(){
    return extIndex ? extIndex.levels.reduce(function(s, lv){ return s + countMasteredInLevel(lv); }, 0) : Object.keys(store.prog.mastered).length;
  }
  function countMasteredByField(fieldIdx, name){
    var cnt = 0, m = store.prog.mastered, meta = store.prog.meta;
    for(var id in m){
      if(!Object.prototype.hasOwnProperty.call(m, id) || !m[id]) continue;
      var w = wordById[id];
      if(w){ if((fieldIdx === 1 ? w.th : w.sc) === name) cnt++; }
      else if(meta[id] && meta[id][fieldIdx] === name) cnt++;
    }
    return cnt;
  }

  function setWordMastered(w, on){
    if(!w || !w.id) return;
    if(on){ store.prog.mastered[w.id] = 1; store.prog.meta[w.id] = [w.lv, w.th, w.sc]; }
    else{ delete store.prog.mastered[w.id]; if(!store.prog.favs[w.id]) delete store.prog.meta[w.id]; }
    saveProg();
  }
  function toggleWordFav(w){
    if(!w || !w.id) return false;
    var next = !store.prog.favs[w.id];
    if(next){ store.prog.favs[w.id] = 1; store.prog.meta[w.id] = [w.lv, w.th, w.sc]; }
    else{ delete store.prog.favs[w.id]; if(!store.prog.mastered[w.id]) delete store.prog.meta[w.id]; }
    saveProg();
    return next;
  }

  /* 视图状态机 */
  var ui = {
    page: 'home', catQuery: '', source: null, sourceItems: [], loading: false, loadErr: '',
    listFilter: 'all', listQuery: '', listShown: CFG.BATCH_SIZE, expandedId: '',
    curOpts: [], answered: false, chosenIdx: -1, isCorrect: false, meaningRevealed: false,
    autoplayBlocked: false, lastSlash: null, summaryData: null
  };
  function syncPracticeFocus(on){ if(document.body) document.body.classList.toggle('ext-in-practice', !!on); }
  function clearLastSlash(){ if(ui.lastSlash && ui.lastSlash.timer) clearTimeout(ui.lastSlash.timer); ui.lastSlash = null; }

  function bookSegHtml(){
    var cur = (typeof window.__vaGetBookSubTab === 'function') ? window.__vaGetBookSubTab() : 'ext';
    return '<div class="subseg c4" id="bookSubSeg">'
      + '<button type="button" class="' + (cur === 'vocab' ? 'on' : '') + '" data-bs="vocab">河大课程</button>'
      + '<button type="button" class="' + (cur === 'ext' ? 'on' : '') + '" data-bs="ext">扩展课程</button>'
      + '<button type="button" class="' + (cur === 'hv' ? 'on' : '') + '" data-bs="hv">汉越词</button>'
      + '<button type="button" class="' + (cur === 'dict' ? 'on' : '') + '" data-bs="dict">词汇默写</button>'
      + '</div>';
  }
  function wireBookSubSeg(){
    var seg = document.getElementById('bookSubSeg');
    if(!seg) return;
    seg.querySelectorAll('button').forEach(function(b){
      b.onclick = function(){ syncPracticeFocus(false); if(typeof window.__vaSetBookSubTab === 'function') window.__vaSetBookSubTab(b.dataset.bs); };
    });
  }
  function dualSourceText(w){
    if(!w || !w.hl) return '';
    return w.hl === '未定课次' ? ('河大课程 · 扩展 ' + w.lv) : ('河大 Bài ' + w.hl + ' · 扩展 ' + w.lv);
  }
  function speakWord(text, btn, isAuto){
    if(!text) return false;
    ui.autoplayBlocked = false;
    if(typeof window.speakVi !== 'function'){
      if(isAuto) ui.autoplayBlocked = true; else toast('当前浏览器不支持朗读');
      return false;
    }
    try{
      window.speakVi(text, btn || null);
      if(isAuto && window.__vzAudio && typeof window.__vzAudio.addEventListener === 'function'){
        try{
          window.__vzAudio.addEventListener('error', function(){
            if(ui.page === 'practice'){ ui.autoplayBlocked = true; renderPracticeHint(); }
          }, { once: true });
        }catch(e){}
      }
      if(isAuto && !navigator.onLine && !('speechSynthesis' in window)) ui.autoplayBlocked = true;
      return true;
    }catch(e){
      if(isAuto) ui.autoplayBlocked = true; else toast('暂时无法播放发音，请稍后重试');
      return false;
    }
  }
  function renderPracticeHint(){ var el = document.getElementById('extAutoHint'); if(el) el.hidden = !ui.autoplayBlocked; }

  function filterSourceItems(src, items){
    if(!src) return [];
    if(src.type === 'level') return items.filter(function(w){ return w.lv === src.key; });
    if(src.type === 'theme') return items.filter(function(w){ return w.th === src.key; });
    if(src.type === 'scene') return items.filter(function(w){ return w.sc === src.key; });
    return items;
  }

  function enterSource(src, targetPage, resumeMode){
    clearLastSlash();
    ui.source = src; ui.page = targetPage; ui.loading = true; ui.loadErr = '';
    ui.listFilter = 'all'; ui.listQuery = ''; ui.listShown = CFG.BATCH_SIZE; ui.expandedId = '';
    renderExtView();
    window.scrollTo(0, 0);
    loadIndex(false)
      .then(function(){
        var validShards = (src.shards || []).filter(function(sk){ return extIndex && extIndex.shards && extIndex.shards[sk]; });
        if(!validShards.length) throw new Error('该存档对应的分片已失效');
        src.shards = validShards;
        return loadShards(validShards);
      })
      .then(function(rawItems){
        ui.sourceItems = filterSourceItems(src, rawItems);
        ui.loading = false;
        if(targetPage === 'practice'){
          if(resumeMode){
            store.session = sanitizeSession(store.session);
            if(store.session){
              if(!prepareCurrentQuestion(true)) return;
            }else{
              startNewRound(src, 'mix');
            }
          }else{
            startNewRound(src, (store.session && store.session.mode) || 'mix');
          }
        }
        renderExtView();
      })
      .catch(function(err){
        ui.loading = false;
        if(resumeMode){
          store.session = null; saveSession();
          markDegraded('原练习存档已失效，已安全重置，不影响已掌握与收藏记录。');
          ui.page = 'home'; renderExtView(); return;
        }
        ui.loadErr = (err && err.message) ? err.message : '数据分片加载失败，请检查网络后重试';
        renderExtView();
      });
  }

  /* 练习闭环核心引擎 */
  function getEligibleUnmastered(items){
    var m = store.prog.mastered;
    return items.filter(function(w){ return !isNonPracticeWord(w) && !m[w.id]; });
  }
  function pickQuestionMode(roundMode, prevMode, isRetry, w){
    if(!canSpeakWord(w)) return 'word';
    if(roundMode === 'word') return 'word';
    if(roundMode === 'listen') return 'listen';
    if(isRetry && prevMode) return prevMode === 'listen' ? 'word' : 'listen';
    return Math.random() < CFG.MIX_LISTEN_RATIO ? 'listen' : 'word';
  }
  function ensureSessionShape(){
    if(!store.session) return null;
    store.session = sanitizeSession(store.session);
    return store.session;
  }
  function startNewRound(src, pMode){
    clearLastSlash();
    var elig = getEligibleUnmastered(ui.sourceItems);
    if(!elig.length){ store.session = null; saveSession(); ui.summaryData = null; return; }
    var picked = shuffleArr(elig).slice(0, CFG.ROUND_SIZE);
    var half = Math.floor(picked.length / 2), modes = [];
    for(var i = 0; i < picked.length; i++){
      modes.push(pMode === 'word' ? 'word' : (pMode === 'listen' ? 'listen' : (i < half ? 'listen' : 'word')));
    }
    modes = shuffleArr(modes);
    var queue = picked.map(function(w, j){ return { id: w.id, qMode: canSpeakWord(w) ? modes[j] : 'word', isRetry: false }; });
    store.session = {
      v: 1,
      source: { type: src.type, key: src.key, title: src.title, shards: src.shards.slice() },
      mode: (pMode === 'word' || pMode === 'listen' || pMode === 'mix') ? pMode : 'mix',
      queue: queue, pos: 0,
      stats: { answered: 0, correct: 0, mastered: 0, newFavIds: [], seenIds: [], unresolvedIds: [], overLimitIds: [] },
      retryCounts: {}, skipCounts: {}, ts: Date.now()
    };
    saveSession();
    prepareCurrentQuestion(true);
  }
  function buildOptionsForWord(target){
    var pool = ui.sourceItems.filter(function(x){
      return x.id !== target.id && !isNonPracticeWord(x) && x.zh && !meaningsOverlap(x.zh, target.zh);
    });
    var cands = shuffleArr(pool.filter(function(x){ return x.lv === target.lv; }))
      .concat(shuffleArr(pool.filter(function(x){ return x.lv !== target.lv; })));
    if(cands.length < CFG.OPT_COUNT - 1){
      var allLoaded = [];
      for(var sk in shardCache){
        if(Object.prototype.hasOwnProperty.call(shardCache, sk)) allLoaded = allLoaded.concat(shardCache[sk]);
      }
      cands = cands.concat(shuffleArr(allLoaded.filter(function(x){
        return x.id !== target.id && !isNonPracticeWord(x) && x.zh && !meaningsOverlap(x.zh, target.zh);
      })));
    }
    var distractors = [];
    for(var i = 0; i < cands.length && distractors.length < CFG.OPT_COUNT - 1; i++){
      var cand = cands[i], dup = false;
      for(var k = 0; k < distractors.length; k++){
        if(meaningsOverlap(distractors[k].zh, cand.zh)){ dup = true; break; }
      }
      if(!dup) distractors.push(cand);
    }
    var opts = distractors.map(function(d){ return { zh: d.zh, ok: false }; });
    opts.push({ zh: target.zh, ok: true });
    return shuffleArr(opts);
  }
  function prepareCurrentQuestion(triggerAudio){
    ui.answered = false; ui.chosenIdx = -1; ui.isCorrect = false;
    ui.meaningRevealed = false; ui.autoplayBlocked = false; ui.curOpts = [];
    var s = ensureSessionShape();
    if(!s || s.pos >= s.queue.length){ finishRound(); return false; }
    while(s.pos < s.queue.length){
      var item = s.queue[s.pos], w = item && wordById[item.id];
      if(!w || store.prog.mastered[item.id]){ s.pos++; }
      else{
        if(!canSpeakWord(w) && item.qMode === 'listen') item.qMode = 'word';
        ui.curOpts = buildOptionsForWord(w);
        if(s.stats.seenIds.indexOf(w.id) === -1) s.stats.seenIds.push(w.id);
        saveSession();
        if(triggerAudio && item.qMode === 'listen') speakWord(w.vi, null, true);
        return true;
      }
    }
    finishRound();
    return false;
  }
  function finishRound(){
    clearLastSlash();
    var s = store.session;
    if(!s || !isPlainObj(s.stats) || !isPlainObj(s.source)){
      store.session = null; saveSession(); ui.page = 'home'; renderExtView(); return;
    }
    var seen = strArr(s.stats.seenIds), unmasteredCnt = 0;
    for(var i = 0; i < seen.length; i++){ if(!store.prog.mastered[seen[i]]) unmasteredCnt++; }
    ui.summaryData = {
      source: s.source, mode: s.mode || 'mix',
      answered: nonNegInt(s.stats.answered), correct: nonNegInt(s.stats.correct),
      wordCount: seen.length, mastered: nonNegInt(s.stats.mastered),
      newFavs: strArr(s.stats.newFavIds).length, unmastered: unmasteredCnt,
      overLimitIds: strArr(s.stats.overLimitIds)
    };
    store.session = null; saveSession(); ui.page = 'summary'; renderExtView(); window.scrollTo(0, 0);
  }
  function scheduleWrongRetry(w, curQMode){
    var s = ensureSessionShape(); if(!s) return;
    if(s.stats.unresolvedIds.indexOf(w.id) === -1) s.stats.unresolvedIds.push(w.id);
    var used = s.retryCounts[w.id] || 0;
    if(used >= CFG.RETRY_MAX){
      if(s.stats.overLimitIds.indexOf(w.id) === -1) s.stats.overLimitIds.push(w.id);
      return;
    }
    for(var k = s.pos + 1; k < s.queue.length; k++){ if(s.queue[k].id === w.id) return; }
    s.retryCounts[w.id] = used + 1;
    var insertAt = Math.min(s.queue.length, s.pos + 1 + CFG.RETRY_GAP);
    s.queue.splice(insertAt, 0, { id: w.id, qMode: pickQuestionMode(s.mode, curQMode, true, w), isRetry: true });
  }
  function answerOption(optIdx){
    var s = ensureSessionShape(); if(ui.answered || !s) return;
    var cur = s.queue[s.pos], w = cur && wordById[cur.id], opt = ui.curOpts[optIdx];
    if(!w || !opt) return;
    ui.answered = true; ui.chosenIdx = optIdx; ui.isCorrect = !!opt.ok;
    s.stats.answered++;
    if(opt.ok){
      s.stats.correct++;
      var uIdx = s.stats.unresolvedIds.indexOf(w.id);
      if(uIdx !== -1) s.stats.unresolvedIds.splice(uIdx, 1);
    }else{ scheduleWrongRetry(w, cur.qMode); }
    saveSession(); renderExtView();
  }
  function doRevealMeaning(){
    var s = ensureSessionShape(); if(!s) return;
    var cur = s.queue[s.pos], w = cur && wordById[cur.id];
    if(!w) return;
    ui.meaningRevealed = true;
    if(!ui.answered){
      ui.answered = true; ui.isCorrect = false; ui.chosenIdx = -1;
      s.stats.answered++; scheduleWrongRetry(w, cur.qMode); saveSession();
    }
    renderExtView();
  }
  function executeSlash(w){
    var s = ensureSessionShape(); if(!s || !w) return;
    clearLastSlash();
    var wasMastered = !!store.prog.mastered[w.id], prevPos = s.pos, wasAnswered = ui.answered, removedTail = [];
    for(var i = s.queue.length - 1; i > s.pos; i--){
      if(s.queue[i].id === w.id){ removedTail.unshift({ index: i, item: s.queue[i] }); s.queue.splice(i, 1); }
    }
    setWordMastered(w, true);
    if(!wasMastered) s.stats.mastered++;
    var uIdx = s.stats.unresolvedIds.indexOf(w.id); if(uIdx !== -1) s.stats.unresolvedIds.splice(uIdx, 1);
    var oIdx = s.stats.overLimitIds.indexOf(w.id); if(oIdx !== -1) s.stats.overLimitIds.splice(oIdx, 1);
    ui.lastSlash = {
      word: w, prevPos: prevPos, wasAnswered: wasAnswered, wasNewMastered: !wasMastered, removedTail: removedTail,
      timer: setTimeout(function(){ ui.lastSlash = null; if(ui.page === 'practice') renderExtView(); }, 6500)
    };
    if(!wasAnswered){
      s.pos++;
      if(s.pos >= s.queue.length){ toast('已斩「' + w.vi + '」'); finishRound(); return; }
      saveSession();
      if(prepareCurrentQuestion(true)) renderExtView();
    }else{ saveSession(); renderExtView(); }
  }
  function undoLastSlash(){
    var ls = ui.lastSlash, s = ensureSessionShape();
    if(!ls || !ls.word) return;
    var w = ls.word; clearLastSlash(); setWordMastered(w, false);
    if(s){
      if(ls.wasNewMastered && s.stats.mastered > 0) s.stats.mastered--;
      for(var i = 0; i < ls.removedTail.length; i++){
        var rec = ls.removedTail[i];
        s.queue.splice(Math.min(rec.index, s.queue.length), 0, rec.item);
      }
      if(!ls.wasAnswered && ls.prevPos >= 0 && ls.prevPos < s.queue.length){
        s.pos = ls.prevPos; saveSession(); prepareCurrentQuestion(false);
      }else{ saveSession(); }
    }
    toast('已撤销斩词「' + w.vi + '」'); renderExtView();
  }
  function doSlashWord(){
    var s = ensureSessionShape(); if(!s) return;
    var cur = s.queue[s.pos], w = cur && wordById[cur.id];
    if(!w) return;
    if(store.prog.mastered[w.id]){
      if(ui.lastSlash && ui.lastSlash.word && ui.lastSlash.word.id === w.id){ undoLastSlash(); }
      else{
        setWordMastered(w, false);
        if(s.stats.mastered > 0) s.stats.mastered--;
        saveSession(); toast('已取消斩词「' + w.vi + '」'); renderExtView();
      }
      return;
    }
    if(ui.answered && !ui.isCorrect && typeof window.openModal === 'function'){
      window.openModal({
        title: '确认直接斩掉该词？',
        desc: '本题刚未独立答对，斩词后「' + w.vi + '（' + w.zh + '）」将标为已掌握并移出后续练习队列。',
        confirmText: '确认斩词', danger: false,
        onConfirm: function(){ executeSlash(w); }
      });
      return;
    }
    executeSlash(w);
  }
  function doToggleFavInPractice(){
    var s = ensureSessionShape(); if(!s) return;
    var cur = s.queue[s.pos], w = cur && wordById[cur.id]; if(!w) return;
    var on = toggleWordFav(w), ix = s.stats.newFavIds.indexOf(w.id);
    if(on){ if(ix === -1) s.stats.newFavIds.push(w.id); toast('已加入收藏'); }
    else{ if(ix !== -1) s.stats.newFavIds.splice(ix, 1); toast('已取消收藏'); }
    saveSession(); renderExtView();
  }
  function doSkipWord(){
    var s = ensureSessionShape(); if(!s || ui.answered) return;
    clearLastSlash();
    var cur = s.queue[s.pos], w = cur && wordById[cur.id]; if(!w) return;
    var hasOtherAfter = false;
    for(var j = s.pos + 1; j < s.queue.length; j++){
      var nx = s.queue[j];
      if(nx && nx.id !== w.id && wordById[nx.id] && !store.prog.mastered[nx.id]){ hasOtherAfter = true; break; }
    }
    if(!hasOtherAfter){
      toast('「' + w.vi + '」已是本轮最后一题，已跳过并留待下一轮');
      s.pos = s.queue.length;
      finishRound();
      return;
    }
    var used = s.skipCounts[w.id] || 0;
    if(used >= CFG.SKIP_MAX){
      toast('「' + w.vi + '」本轮已跳过 ' + CFG.SKIP_MAX + ' 次，留待下一轮');
      s.pos++;
      if(s.pos >= s.queue.length){ finishRound(); return; }
      saveSession();
      if(prepareCurrentQuestion(true)) renderExtView();
      return;
    }
    s.skipCounts[w.id] = used + 1;
    var insertAt = Math.min(s.queue.length, Math.max(s.pos + 2, s.pos + 4));
    s.queue.splice(insertAt, 0, { id: w.id, qMode: cur.qMode, isRetry: cur.isRetry });
    s.pos++; saveSession();
    toast('已跳过，稍后再现（本轮 ' + s.skipCounts[w.id] + '/' + CFG.SKIP_MAX + '）');
    if(prepareCurrentQuestion(true)) renderExtView();
  }
  function doNextQuestion(){
    var s = ensureSessionShape(); if(!s) return;
    clearLastSlash();
    s.pos++;
    if(s.pos >= s.queue.length){ finishRound(); return; }
    saveSession();
    if(prepareCurrentQuestion(true)) renderExtView();
  }
  function switchPracticeMode(nextMode){
    var s = ensureSessionShape(); if(!s || s.mode === nextMode) return;
    s.mode = nextMode;
    for(var i = s.pos; i < s.queue.length; i++){
      var w = wordById[s.queue[i].id]; if(!w || (i === s.pos && ui.answered)) continue;
      s.queue[i].qMode = pickQuestionMode(nextMode, null, false, w);
    }
    saveSession();
    var cur = s.queue[s.pos];
    if(cur && !ui.answered && cur.qMode === 'listen' && wordById[cur.id]) speakWord(wordById[cur.id].vi, null, true);
    renderExtView();
  }

  /* 渲染模块 */
  function renderBannerHtml(){
    return storageDegraded ? ('<div class="ext-banner">' + ic('alert') + '<span>' + escH(storageMsg) + '</span></div>') : '';
  }
  function renderHomeContent(){
    if(!extIndex){
      return indexError
        ? '<div class="ext-empty"><p style="margin:0 0 12px">扩展课程索引加载失败（' + escH(indexError) + '）</p><button type="button" class="ext-btn ext-btn-pri" id="extRetryIdx">重新加载</button></div>'
        : '<div class="ext-skel">正在加载扩展课程索引…</div>';
    }
    var totalWords = countDynamicTotal(), masteredAll = countMasteredTotal();
    var themeCnt = countThemeClasses(), sceneCnt = countSceneClasses();
    var lvFirst = extIndex.levels[0] ? extIndex.levels[0].code : 'A1';
    var lvLast  = extIndex.levels[extIndex.levels.length - 1] ? extIndex.levels[extIndex.levels.length - 1].code : 'C1';
    var headHtml = '<div class="ext-head"><div class="ext-head-top"><h2 class="ext-head-t">扩展课程</h2><span class="ext-head-c">共 ' + totalWords + ' 词 · ' + escH(lvFirst) + '–' + escH(lvLast) + '</span></div>'
      + '<p class="ext-head-s">独立扩展词库（与河内大学课程分板块统计，进度不互通）· ' + extIndex.levels.length + ' 级词书 / ' + themeCnt + ' 主题 / ' + sceneCnt + ' 场景' + (masteredAll ? ' · 已掌握 ' + masteredAll + ' 词' : '') + '</p></div>';
    var resumeHtml = '', sess = ensureSessionShape();
    if(sess && sess.pos < sess.queue.length){
      var rem = sess.queue.length - sess.pos;
      var mLabel = sess.mode === 'listen' ? '听音选义' : (sess.mode === 'word' ? '看词选义' : '混合模式');
      resumeHtml = '<div class="ext-resume"><div class="ext-resume-i"><div class="ext-resume-k">继续上次练习 · ' + mLabel + '</div><div class="ext-resume-t">' + escH(sess.source.title) + '</div><div class="ext-resume-s">剩余 ' + rem + ' 题</div></div>'
        + '<div class="ext-resume-a"><button type="button" class="ext-btn ext-btn-pri ext-btn-sm" id="extResumeGo">继续</button><button type="button" class="ext-btn ext-btn-ghost ext-btn-sm" id="extResumeDrop">清除</button></div></div>';
    }
    var tab = store.ui.tab;
    var segHtml = '<div class="ext-seg" role="tablist" aria-label="扩展课程入口">'
      + '<button type="button" role="tab" aria-selected="' + (tab === 'levels') + '" class="' + (tab === 'levels' ? 'on' : '') + '" data-etab="levels">' + ic('book') + '<span>等级</span></button>'
      + '<button type="button" role="tab" aria-selected="' + (tab === 'themes') + '" class="' + (tab === 'themes' ? 'on' : '') + '" data-etab="themes">' + ic('layers') + '<span>主题</span></button>'
      + '<button type="button" role="tab" aria-selected="' + (tab === 'scenes') + '" class="' + (tab === 'scenes' ? 'on' : '') + '" data-etab="scenes">' + ic('compass') + '<span>场景</span></button></div>';
    return headHtml + resumeHtml + segHtml + (tab === 'levels' ? renderLevelsTab() : (tab === 'themes' ? renderThemesTab() : renderScenesTab()));
  }
  function renderLevelsTab(){
    return '<div class="ext-books">' + extIndex.levels.map(function(lv){
      var m = countMasteredInLevel(lv), pct = lv.count ? Math.round(m / lv.count * 100) : 0;
      var progHtml = m === 0
        ? '<div class="ext-prog"><div class="ext-prog-tx is-z"><span>尚未开始</span></div></div>'
        : '<div class="ext-prog"><div class="ext-prog-tx"><span>已掌握 ' + m + ' / ' + lv.count + '</span><span>' + pct + '%</span></div><div class="ext-pbar"><i style="width:' + pct + '%"></i></div></div>';
      return '<article class="ext-book"><div class="ext-cov"><img src="' + escH(document.documentElement.dataset.theme==='dark'&&lv.coverDark?lv.coverDark:lv.cover) + '" data-cover="' + escH(lv.cover) + '" data-cover-dark="' + escH(lv.coverDark||lv.cover) + '" alt="' + escH(lv.title) + '" loading="lazy" decoding="async"><div class="ext-cov-sc"></div><div class="ext-cov-bdg"><div class="ext-cov-lv">' + escH(lv.code) + '</div><span class="ext-cov-tg">' + escH(lv.badge) + '</span></div></div>'
        + '<div class="ext-book-b"><div class="ext-book-row"><h3 class="ext-book-t">' + escH(lv.title) + '</h3><span class="ext-book-n">' + lv.count + ' 词</span></div><p class="ext-book-d">' + escH(lv.subtitle) + '</p>' + progHtml
        + '<div class="ext-book-a"><button type="button" class="ext-btn ext-btn-sec" data-lv-list="' + escH(lv.code) + '">查看词表</button><button type="button" class="ext-btn ext-btn-pri" data-lv-prac="' + escH(lv.code) + '">开始练习</button></div></div></article>';
    }).join('') + '</div>';
  }
  function renderThemesTab(){
    var q = stripViKey(ui.catQuery), fb = extIndex.themeFallback;
    var thPh = '搜索主题名（' + countThemeClasses() + ' 类' + (fb && fb.name ? ' + ' + fb.name : '') + '）';
    var searchHtml = '<div class="ext-sbox">' + ic('search') + '<input id="extCatSearch" placeholder="' + escH(thPh) + '" value="' + escH(ui.catQuery) + '" autocomplete="off"><button type="button" class="ext-sclr" id="extCatClr" ' + (ui.catQuery ? '' : 'hidden') + '>清空</button></div>';
    var fbM = fb ? countMasteredByField(1, fb.name) : 0;
    var fbHtml = fb ? ('<button type="button" class="ext-fbk" data-th-open="' + escH(fb.name) + '"><div><b>' + escH(fb.name) + '（兜底组）</b><span>' + escH(fb.desc) + '</span></div><div class="ext-thrt"><span>' + fb.count + ' 词</span>' + (fbM ? '<span class="ext-thm">已斩 ' + fbM + '</span>' : '') + ic('chevR') + '</div></button>') : '';
    if(q){
      var hits = [];
      extIndex.themeGroups.forEach(function(g){ g.items.forEach(function(it){ if(stripViKey(it.name + ' ' + g.name).indexOf(q) !== -1) hits.push(it); }); });
      if(fb && stripViKey(fb.name).indexOf(q) !== -1) hits.push(fb);
      return searchHtml + (hits.length ? ('<div class="ext-grp open"><div class="ext-gb">' + hits.map(renderThemeRow).join('') + '</div></div>') : ('<div class="ext-empty">未找到包含「' + escH(ui.catQuery) + '」的主题分类</div>'));
    }
    var openList = store.ui.openThemeGroups || [];
    return searchHtml + '<div class="ext-grps">' + extIndex.themeGroups.map(function(g){
      var isOpen = openList.indexOf(g.id) !== -1;
      return '<section class="ext-grp ' + (isOpen ? 'open' : '') + '"><button type="button" class="ext-ghd" data-tg-toggle="' + escH(g.id) + '" aria-expanded="' + isOpen + '"><div class="ext-group-l"><div class="ext-gn">' + escH(g.name) + '</div><div class="ext-gm">' + g.themeCount + ' 个主题 · 合计 ' + g.count + ' 词</div></div>' + ic('chev', 'ext-chv') + '</button><div class="ext-gb">' + g.items.map(renderThemeRow).join('') + '</div></section>';
    }).join('') + '</div>' + fbHtml;
  }
  function renderThemeRow(it){
    var m = countMasteredByField(1, it.name), done = it.count > 0 && m >= it.count;
    return '<button type="button" class="ext-thr ' + (done ? 'done' : '') + '" data-th-open="' + escH(it.name) + '"><span class="ext-thn">' + (done ? '<span class="ext-dm">' + ic('check') + '</span>' : '') + '<span>' + escH(it.name) + '</span></span><span class="ext-thrt"><span>' + it.count + ' 词</span>' + (m ? '<span class="ext-thm">已斩 ' + m + '</span>' : '') + ic('chevR') + '</span></button>';
  }
  function renderScenesTab(){
    var q = stripViKey(ui.catQuery), fb = extIndex.sceneFallback;
    var scPh = '搜索场景名或说明（' + countSceneClasses() + ' 大类' + (fb && fb.name ? ' + ' + fb.name : '') + '）';
    var searchHtml = '<div class="ext-sbox">' + ic('search') + '<input id="extCatSearch" placeholder="' + escH(scPh) + '" value="' + escH(ui.catQuery) + '" autocomplete="off"><button type="button" class="ext-sclr" id="extCatClr" ' + (ui.catQuery ? '' : 'hidden') + '>清空</button></div>';
    var fbM = fb ? countMasteredByField(2, fb.name) : 0;
    var fbHtml = fb ? ('<button type="button" class="ext-fbk" data-sc-open="' + escH(fb.name) + '"><div><b>' + escH(fb.name) + '（兜底组）</b><span>' + escH(fb.desc) + '</span></div><div class="ext-thrt"><span>' + fb.count + ' 词</span>' + (fbM ? '<span class="ext-thm">已斩 ' + fbM + '</span>' : '') + ic('chevR') + '</div></button>') : '';
    if(q){
      var hits = [];
      extIndex.sceneGroups.forEach(function(g){ g.items.forEach(function(it){ if(stripViKey(it.name + ' ' + (it.desc || '') + ' ' + g.name).indexOf(q) !== -1) hits.push(it); }); });
      if(fb && stripViKey(fb.name).indexOf(q) !== -1) hits.push(fb);
      return searchHtml + (hits.length ? ('<div class="ext-scl" style="padding:0">' + hits.map(renderSceneCard).join('') + '</div>') : ('<div class="ext-empty">未找到包含「' + escH(ui.catQuery) + '」的场景分类</div>'));
    }
    var openList = store.ui.openSceneGroups || [];
    return searchHtml + '<div class="ext-grps">' + extIndex.sceneGroups.map(function(g){
      var isOpen = openList.indexOf(g.id) !== -1;
      return '<section class="ext-grp ' + (isOpen ? 'open' : '') + '"><button type="button" class="ext-ghd" data-sg-toggle="' + escH(g.id) + '" aria-expanded="' + isOpen + '"><div class="ext-group-l"><div class="ext-gn">' + escH(g.name) + '</div><div class="ext-gm">' + g.sceneCount + ' 个场景 · 合计 ' + g.count + ' 词</div></div>' + ic('chev', 'ext-chv') + '</button><div class="ext-gb"><div class="ext-scl">' + g.items.map(renderSceneCard).join('') + '</div></div></section>';
    }).join('') + '</div>' + fbHtml;
  }
  function renderSceneCard(it){
    var m = countMasteredByField(2, it.name), done = it.count > 0 && m >= it.count;
    return '<button type="button" class="ext-scc" data-sc-open="' + escH(it.name) + '"><span class="ext-sci">' + ic(it.icon || 'compass') + '</span><span class="ext-scb"><span class="ext-sc-top"><span class="ext-scn">' + escH(it.name) + '</span><span class="ext-sccnt">' + it.count + ' 词</span></span><span class="ext-scd">' + escH(it.desc || '') + '</span><span class="ext-scp">' + (done ? '已全部掌握' : (m ? ('已掌握 ' + m + ' / ' + it.count) : '尚未开始')) + '</span></span></button>';
  }
  function renderListContent(){
    var src = ui.source || { type: 'level', title: '词表' };
    var navHtml = '<div class="ext-subnav"><button type="button" class="ext-back" id="extBackHome">' + ic('chevL') + '<span>返回扩展课程</span></button><span class="ext-tg ext-tg-lv">' + (src.type === 'level' ? '等级词书' : (src.type === 'theme' ? '主题词表' : '场景词表')) + '</span></div>';
    if(ui.loading) return navHtml + '<div class="ext-skel">正在按需加载词表分片…</div>';
    if(ui.loadErr) return navHtml + '<div class="ext-empty"><p style="margin:0 0 12px">分片加载失败：' + escH(ui.loadErr) + '</p><button type="button" class="ext-btn ext-btn-pri" id="extRetrySrc">重试加载</button></div>';
    var all = ui.sourceItems, mMap = store.prog.mastered, fMap = store.prog.favs;
    var masteredCnt = 0, favCnt = 0, nonPracCnt = 0;
    for(var i = 0; i < all.length; i++){
      if(mMap[all[i].id]) masteredCnt++;
      if(fMap[all[i].id]) favCnt++;
      if(isNonPracticeWord(all[i])) nonPracCnt++;
    }
    var unmasteredElig = getEligibleUnmastered(all).length;
    var heroHtml = '<div class="ext-lhero"><h3>' + escH(src.title) + '</h3><div class="ext-lstat"><span>共 <b>' + all.length + '</b> 词</span><span>已掌握 <b>' + masteredCnt + '</b></span><span>已收藏 <b>' + favCnt + '</b></span></div>'
      + (nonPracCnt ? '<div style="font-size:12px;color:var(--ex-ink3);margin-top:4px">含 ' + nonPracCnt + ' 条构词/专名词条（词表可查，练习自动跳过）</div>' : '')
      + '<div class="ext-lacts"><button type="button" class="ext-btn ext-btn-pri" id="extListStartPrac" ' + (unmasteredElig ? '' : 'disabled') + '>' + (unmasteredElig ? ('开始练习（本轮最多 ' + Math.min(CFG.ROUND_SIZE, unmasteredElig) + ' 题）') : '本表可练词已全部掌握') + '</button></div></div>';
    var searchHtml = '<div class="ext-sbox">' + ic('search') + '<input id="extWordSearch" placeholder="搜越南语（支持无声调）或中文释义" value="' + escH(ui.listQuery) + '" autocomplete="off"><button type="button" class="ext-sclr" id="extWordClr" ' + (ui.listQuery ? '' : 'hidden') + '>清空</button></div>';
    var flt = ui.listFilter;
    var fltHtml = '<div class="ext-flts">'
      + '<button type="button" class="ext-fp ' + (flt === 'all' ? 'on' : '') + '" data-eflt="all">全部 ' + all.length + '</button>'
      + '<button type="button" class="ext-fp ' + (flt === 'unmastered' ? 'on' : '') + '" data-eflt="unmastered">未掌握 ' + (all.length - masteredCnt) + '</button>'
      + '<button type="button" class="ext-fp ' + (flt === 'mastered' ? 'on' : '') + '" data-eflt="mastered">已掌握 ' + masteredCnt + '</button>'
      + '<button type="button" class="ext-fp ' + (flt === 'fav' ? 'on' : '') + '" data-eflt="fav">已收藏 ' + favCnt + '</button></div>';
    var q = stripViKey(ui.listQuery);
    var filtered = all.filter(function(w){
      if(flt === 'unmastered' && mMap[w.id]) return false;
      if(flt === 'mastered' && !mMap[w.id]) return false;
      if(flt === 'fav' && !fMap[w.id]) return false;
      return !q || stripViKey(w.vi + ' ' + w.zh + ' ' + (w.allZh || '')).indexOf(q) !== -1;
    });
    if(!filtered.length){
      return navHtml + heroHtml + searchHtml + fltHtml + '<div class="ext-empty"><p style="margin:0 0 10px">当前筛选与搜索条件下没有匹配词条</p><button type="button" class="ext-btn ext-btn-sec ext-btn-sm" id="extResetFilter">重置筛选</button></div>';
    }
    var slice = filtered.slice(0, ui.listShown);
    var listHtml = '<div class="ext-wlist">' + slice.map(function(w){
      var isM = !!mMap[w.id], isF = !!fMap[w.id], isOpen = ui.expandedId === w.id;
      var dual = dualSourceText(w), spkOk = canSpeakWord(w), mkBadge = '';
      if(w.mk && w.mk.indexOf('构词单字/残片') === 0) mkBadge = '<span class="ext-tg ext-tg-sf">构词提示</span>';
      else if(w.mk === '专名') mkBadge = '<span class="ext-tg ext-tg-sf">专名</span>';
      var detailHtml = isOpen ? ('<div class="ext-wd">'
        + (w.allZh ? '<div class="ext-wd-s"><div class="ext-wd-l">完整释义</div><div>' + escH(w.allZh) + '</div></div>' : '')
        + (w.ex ? '<div class="ext-wd-s"><div class="ext-wd-l">例句</div><div class="ext-wex"><div><div class="ext-wex-v" lang="vi">' + escH(w.ex) + '</div>' + (w.exZh ? '<div class="ext-wex-z">' + escH(w.exZh) + '</div>' : '') + '</div><button type="button" class="ext-spk" data-espk="' + escH(w.ex) + '" aria-label="朗读例句">' + ic('vol') + '</button></div></div>' : '')
        + '<div class="ext-wd-s"><div class="ext-wd-l">归属与来源</div><div>等级 ' + escH(w.lv) + ' · 主题「' + escH(w.th) + '」 · 场景「' + escH(w.sc) + '」' + (dual ? '<br>双来源标注：' + escH(dual) + '（河大与扩展进度独立统计）' : '') + '</div></div>'
        + '<div class="ext-wd-a"><button type="button" class="ext-btn ext-btn-sec" data-w-fav="' + escH(w.id) + '">' + ic('star') + '<span>' + (isF ? '取消收藏' : '收藏') + '</span></button><button type="button" class="ext-btn ' + (isM ? 'ext-btn-sec' : 'ext-btn-pri') + '" data-w-mast="' + escH(w.id) + '">' + ic('check') + '<span>' + (isM ? '取消已掌握' : '标记已掌握') + '</span></button></div></div>') : '';
      return '<div class="ext-wc"><div class="ext-wr" data-w-toggle="' + escH(w.id) + '"><div class="ext-wm"><div class="ext-wt"><span class="ext-wvi" lang="vi">' + escH(w.vi) + '</span><span class="ext-tg ext-tg-lv">' + escH(w.lv) + '</span>' + (dual ? '<span class="ext-tg ext-tg-bo">' + escH(dual) + '</span>' : '') + mkBadge + (isM ? '<span class="ext-tg ext-tg-ok">已斩</span>' : '') + (isF ? '<span class="ext-tg ext-tg-fv">已藏</span>' : '') + '</div><div class="ext-wzh">' + escH(w.zh) + '</div></div><button type="button" class="ext-spk" data-espk="' + escH(w.vi) + '" ' + (spkOk ? '' : 'disabled') + ' aria-label="朗读词条">' + ic('vol') + '</button></div>' + detailHtml + '</div>';
    }).join('') + '</div>';
    var footHtml = slice.length < filtered.length
      ? '<div class="ext-lm"><button type="button" class="ext-btn ext-btn-sec" id="extLoadMore">加载更多（已显示 ' + slice.length + ' / ' + filtered.length + ' 词）</button></div>'
      : '<div class="ext-end">已全部加载（共 ' + filtered.length + ' 词）</div>';
    return navHtml + heroHtml + searchHtml + fltHtml + listHtml + footHtml;
  }
  function renderPracticeContent(){
    var s = ensureSessionShape();
    var rightSlot = (ui.lastSlash && ui.lastSlash.word)
      ? '<div class="ext-undo"><span>已斩「' + escH(ui.lastSlash.word.vi) + '」</span><button type="button" id="extUndoSlash">撤销</button></div>'
      : (s ? '<span class="ext-pmeta">剩余 ' + Math.max(0, s.queue.length - s.pos) + ' 题 · 已答 ' + s.stats.answered + '</span>' : '');
    var navHtml = '<div class="ext-prac-bar"><button type="button" class="ext-back" id="extExitPrac">' + ic('chevL') + '<span>退出保存</span></button>' + rightSlot + '</div>';
    if(ui.loading) return navHtml + '<div class="ext-skel">正在加载本轮练习词库…</div>';
    if(ui.loadErr) return navHtml + '<div class="ext-empty"><p style="margin:0 0 12px">分片加载失败：' + escH(ui.loadErr) + '</p><button type="button" class="ext-btn ext-btn-pri" id="extRetrySrc">重试加载</button></div>';
    if(!s || s.pos >= s.queue.length){
      return navHtml + '<div class="ext-empty"><p style="margin:0 0 12px">「' + escH(ui.source ? ui.source.title : '当前词池') + '」中的可练词已全部掌握。</p><button type="button" class="ext-btn ext-btn-pri" id="extBackHome">返回扩展首页</button></div>';
    }
    var cur = s.queue[s.pos], w = cur && wordById[cur.id];
    if(!w) return navHtml + '<div class="ext-empty"><p style="margin:0 0 12px">词条存档不完整，请返回重新开始。</p><button type="button" class="ext-btn ext-btn-pri" id="extBackHome">返回扩展首页</button></div>';
    var isListen = cur.qMode === 'listen', isFav = !!store.prog.favs[w.id], isMast = !!store.prog.mastered[w.id], dual = dualSourceText(w);
    var modeSeg = '<div class="ext-mseg" role="tablist" aria-label="练习模式">'
      + '<button type="button" class="' + (s.mode === 'mix' ? 'on' : '') + '" data-pmode="mix">混合（1:1）</button>'
      + '<button type="button" class="' + (s.mode === 'word' ? 'on' : '') + '" data-pmode="word">看词选义</button>'
      + '<button type="button" class="' + (s.mode === 'listen' ? 'on' : '') + '" data-pmode="listen">听音选义</button></div>';
    var promptInner = isListen
      ? ((ui.answered || ui.meaningRevealed)
          ? '<div class="ext-qp-row"><div class="ext-qw" lang="vi">' + escH(w.vi) + '</div><button type="button" class="ext-spk" id="extReplayCur" aria-label="重播发音">' + ic('vol') + '</button></div>'
          : '<div class="ext-qa"><button type="button" class="ext-btn ext-btn-pri ext-btn-sm" id="extPlayCur">' + ic('vol') + '<span>播放发音</span></button><button type="button" class="ext-btn ext-btn-sec ext-btn-sm" id="extReplayCur">' + ic('repeat') + '<span>重播</span></button></div><div class="ext-ahint" id="extAutoHint" ' + (ui.autoplayBlocked ? '' : 'hidden') + '>未能自动播放，请点「播放发音」</div>')
      : '<div class="ext-qp-row"><div class="ext-qw" lang="vi">' + escH(w.vi) + '</div><button type="button" class="ext-spk" id="extPlayCur" ' + (canSpeakWord(w) ? '' : 'disabled') + ' aria-label="朗读词条">' + ic('vol') + '</button></div>';
    var letters = ['A', 'B', 'C', 'D'];
    var optsHtml = '<div class="ext-opts">' + ui.curOpts.map(function(o, i){
      var cls = 'ext-opt' + (ui.answered ? (o.ok ? ' ok' : (i === ui.chosenIdx ? ' bad' : ' dim')) : '');
      return '<button type="button" class="' + cls + '" data-eopt="' + i + '" ' + (ui.answered ? 'disabled' : '') + '><span class="ext-opt-k">' + letters[i] + '</span><span class="ext-opt-t">' + escH(o.zh) + '</span></button>';
    }).join('') + '</div>';
    var fbHtml = (ui.answered || ui.meaningRevealed)
      ? '<div class="ext-fb ' + (ui.isCorrect ? 'ok' : 'bad') + '"><div class="ext-fb-hd"><span>' + (ui.isCorrect ? '答对了' : (ui.meaningRevealed && ui.chosenIdx === -1 ? '已看词义（计错待重现）' : '答错了（已入错词重现）')) + '</span><span>' + escH(dual || w.lv) + '</span></div><div><b lang="vi">' + escH(w.vi) + '</b>：' + escH(w.allZh || w.zh) + '</div>' + (w.ex ? '<div class="ext-fb-ex"><span lang="vi">' + escH(w.ex) + '</span>' + (w.exZh ? ' · ' + escH(w.exZh) : '') + '</div>' : '') + '</div>'
      : '';
    var act4Html = '<div class="ext-act4">'
      + '<button type="button" id="extActSlash" class="' + (isMast ? 'ok' : '') + '">' + ic('slash') + '<span>' + (isMast ? '撤销斩' : '斩词') + '</span></button>'
      + '<button type="button" id="extActFav" class="' + (isFav ? 'on' : '') + '">' + ic('star') + '<span>' + (isFav ? '已藏' : '收藏') + '</span></button>'
      + '<button type="button" id="extActSkip" ' + (ui.answered ? 'disabled' : '') + '>' + ic('skip') + '<span>跳过</span></button>'
      + '<button type="button" id="extActReveal" class="' + (ui.meaningRevealed ? 'on' : '') + '">' + ic('eye') + '<span>看义</span></button></div>';
    var nextHtml = ui.answered
      ? '<div class="ext-nxt"><button type="button" class="ext-btn ext-btn-pri" id="extNextBtn">' + (s.pos + 1 < s.queue.length ? '下一题' : '查看本轮小结') + '</button></div>' : '';
    return navHtml + modeSeg + '<div class="ext-qc"><div class="ext-qtags"><span class="ext-tg ext-tg-lv">' + (isListen ? '听音选义' : '看词选义') + ' · ' + escH(s.source.title) + '</span>' + (cur.isRetry ? '<span class="ext-tg ext-tg-bo">错词重现</span>' : '<span class="ext-tg ext-tg-sf">' + escH(w.lv) + '</span>') + '</div><div class="ext-qp">' + promptInner + '</div>' + optsHtml + fbHtml + act4Html + nextHtml + '</div>';
  }
  function renderSummaryContent(){
    var d = ui.summaryData;
    if(!d) return '<div class="ext-empty"><button type="button" class="ext-btn ext-btn-pri" id="extBackHome">返回扩展首页</button></div>';
    var acc = d.answered ? Math.round(d.correct / d.answered * 100) : 0;
    var overHtml = (d.overLimitIds && d.overLimitIds.length)
      ? '<div class="ext-miss-list"><div style="font-weight:700;margin-bottom:6px;color:var(--ex-ink)">以下 ' + d.overLimitIds.length + ' 词本轮重现已达上限（' + CFG.RETRY_MAX + ' 次），留待下一轮巩固：</div>'
        + d.overLimitIds.map(function(id){ var w = wordById[id]; return w ? '<div class="ext-miss-item"><b lang="vi">' + escH(w.vi) + '</b><span>' + escH(w.zh) + '</span></div>' : ''; }).join('') + '</div>' : '';
    return '<div class="ext-qc"><div class="ext-qtags"><span class="ext-tg ext-tg-ok">本轮完成</span><span class="ext-tg ext-tg-lv">' + escH(d.source.title) + '</span></div>'
      + '<h3 style="margin:0;font-size:20px;color:var(--ex-ink)">本轮练习小结</h3><p style="margin:4px 0 0;font-size:13px;color:var(--ex-ink2)">覆盖 ' + d.wordCount + ' 个词 · 正确率 ' + acc + '%</p>'
      + '<div class="ext-sgrid"><div class="ext-scell"><b>' + d.answered + '</b><span>本轮答题数</span></div><div class="ext-scell"><b>' + d.correct + '</b><span>答对题数</span></div><div class="ext-scell"><b>' + d.mastered + '</b><span>本轮斩词数</span></div><div class="ext-scell"><b>' + d.newFavs + '</b><span>本轮新收藏</span></div></div>'
      + '<div style="font-size:13.5px;color:var(--ex-ink2);text-align:center">本轮仍未掌握：<b>' + d.unmastered + '</b> 词</div>' + overHtml
      + '<div class="ext-sum-a"><button type="button" class="ext-btn ext-btn-pri" id="extSumAgain">再来一轮</button><div class="ext-sum-r"><button type="button" class="ext-btn ext-btn-sec" id="extSumList">回词表</button><button type="button" class="ext-btn ext-btn-sec" id="extSumHome">回扩展首页</button></div></div></div>';
  }

  var searchDebTimer = null;
  function renderExtView(){
    var stage = document.getElementById('stage');
    if(!stage) return;
    try{
      var inPrac = (ui.page === 'practice');
      syncPracticeFocus(inPrac);
      var mb = document.getElementById('mainbtn'); if(mb) mb.style.display = 'none';
      var pb = document.getElementById('pbar'); if(pb) pb.style.width = '0%';
      var ln = document.getElementById('lessonName'); if(ln) ln.textContent = '词书 · 扩展课程';
      var k = document.getElementById('kicker'); if(k) k.textContent = '扩展课程 · 独立板块';
      var p = document.getElementById('prompt'), s = document.getElementById('sub');
      if(p) p.textContent = ui.page === 'home' ? '扩展课程' : (ui.page === 'list' ? (ui.source ? ui.source.title : '词表') : (ui.page === 'practice' ? '扩展词练习' : '本轮小结'));
      if(s) s.textContent = ui.page === 'home' ? '按等级词书、主题分类或生活场景自主练习，免登录本地保存进度' : '';
      var content = ui.page === 'home' ? renderHomeContent() : (ui.page === 'list' ? renderListContent() : (ui.page === 'practice' ? renderPracticeContent() : renderSummaryContent()));
      stage.innerHTML = (inPrac ? '' : bookSegHtml()) + '<div class="ext-root" id="extCourseRoot">' + renderBannerHtml() + content + '</div>';
      if(!inPrac) wireBookSubSeg();
      wireExtEvents(stage);
    }catch(err){
      syncPracticeFocus(false); store.session = null; saveSession();
      markDegraded('检测到异常状态，已自动恢复扩展课程首页（已掌握与收藏记录未受影响）。');
      ui.page = 'home';
      stage.innerHTML = bookSegHtml() + '<div class="ext-root" id="extCourseRoot">' + renderBannerHtml() + '<div class="ext-empty"><p style="margin:0 0 12px">已自动恢复，请点击下方重新进入。</p><button type="button" class="ext-btn ext-btn-pri" id="extBackHome">刷新扩展首页</button></div></div>';
      wireBookSubSeg(); wireExtEvents(stage);
    }
  }

  function findThemeObj(name){
    if(extIndex.themeFallback && extIndex.themeFallback.name === name) return extIndex.themeFallback;
    for(var i = 0; i < extIndex.themeGroups.length; i++){
      var items = extIndex.themeGroups[i].items;
      for(var j = 0; j < items.length; j++){ if(items[j].name === name) return items[j]; }
    }
    return null;
  }
  function findSceneObj(name){
    if(extIndex.sceneFallback && extIndex.sceneFallback.name === name) return extIndex.sceneFallback;
    for(var i = 0; i < extIndex.sceneGroups.length; i++){
      var items = extIndex.sceneGroups[i].items;
      for(var j = 0; j < items.length; j++){ if(items[j].name === name) return items[j]; }
    }
    return null;
  }

  function wireExtEvents(stage){
    var root = stage.querySelector('#extCourseRoot'); if(!root) return;
    var q = function(sel){ return root.querySelector(sel); };
    var on = function(sel, fn){ var el = q(sel); if(el) el.onclick = fn; };
    on('#extRetryIdx', function(){ loadIndex(true).then(renderExtView, renderExtView); renderExtView(); });
    on('#extRetrySrc', function(){ if(ui.source) enterSource(ui.source, ui.page, false); });
    on('#extResumeGo', function(){ var sess = ensureSessionShape(); if(sess && sess.source) enterSource(sess.source, 'practice', true); else renderExtView(); });
    on('#extResumeDrop', function(){ store.session = null; saveSession(); renderExtView(); });
    root.querySelectorAll('[data-etab]').forEach(function(b){ b.onclick = function(){ if(store.ui.tab === b.dataset.etab) return; store.ui.tab = b.dataset.etab; ui.catQuery = ''; saveUi(); renderExtView(); }; });
    root.querySelectorAll('[data-lv-list]').forEach(function(b){ b.onclick = function(){ var lv = extIndex.levels.find(function(x){ return x.code === b.dataset.lvList; }); if(lv) enterSource({ type: 'level', key: lv.code, title: lv.title, shards: lv.shards.slice() }, 'list', false); }; });
    root.querySelectorAll('[data-lv-prac]').forEach(function(b){ b.onclick = function(){ var lv = extIndex.levels.find(function(x){ return x.code === b.dataset.lvPrac; }); if(lv) enterSource({ type: 'level', key: lv.code, title: lv.title, shards: lv.shards.slice() }, 'practice', false); }; });
    root.querySelectorAll('[data-tg-toggle]').forEach(function(b){ b.onclick = function(){ var a = store.ui.openThemeGroups || [], ix = a.indexOf(b.dataset.tgToggle); if(ix === -1) a.push(b.dataset.tgToggle); else a.splice(ix, 1); store.ui.openThemeGroups = a; saveUi(); renderExtView(); }; });
    root.querySelectorAll('[data-sg-toggle]').forEach(function(b){ b.onclick = function(){ var a = store.ui.openSceneGroups || [], ix = a.indexOf(b.dataset.sgToggle); if(ix === -1) a.push(b.dataset.sgToggle); else a.splice(ix, 1); store.ui.openSceneGroups = a; saveUi(); renderExtView(); }; });
    root.querySelectorAll('[data-th-open]').forEach(function(b){ b.onclick = function(){ var o = findThemeObj(b.dataset.thOpen); if(o) enterSource({ type: 'theme', key: o.name, title: o.name, shards: o.shards.slice() }, 'list', false); }; });
    root.querySelectorAll('[data-sc-open]').forEach(function(b){ b.onclick = function(){ var o = findSceneObj(b.dataset.scOpen); if(o) enterSource({ type: 'scene', key: o.name, title: o.name, shards: o.shards.slice() }, 'list', false); }; });
    var catIn = q('#extCatSearch');
    if(catIn) catIn.oninput = function(){
      var val = catIn.value, pos = catIn.selectionStart; clearTimeout(searchDebTimer);
      searchDebTimer = setTimeout(function(){ ui.catQuery = val; renderExtView(); var el = document.getElementById('extCatSearch'); if(el){ el.focus(); try{ el.setSelectionRange(pos, pos); }catch(e){} } }, 140);
    };
    on('#extCatClr', function(){ ui.catQuery = ''; renderExtView(); });
    on('#extBackHome', function(){ clearLastSlash(); ui.page = 'home'; renderExtView(); window.scrollTo(0, 0); });
    on('#extListStartPrac', function(){ if(ui.source){ ui.page = 'practice'; startNewRound(ui.source, (store.session && store.session.mode) || 'mix'); renderExtView(); window.scrollTo(0, 0); } });
    var wSearch = q('#extWordSearch');
    if(wSearch) wSearch.oninput = function(){
      var val = wSearch.value, pos = wSearch.selectionStart; clearTimeout(searchDebTimer);
      searchDebTimer = setTimeout(function(){ ui.listQuery = val; ui.listShown = CFG.BATCH_SIZE; renderExtView(); var el = document.getElementById('extWordSearch'); if(el){ el.focus(); try{ el.setSelectionRange(pos, pos); }catch(e){} } }, 160);
    };
    on('#extWordClr', function(){ ui.listQuery = ''; ui.listShown = CFG.BATCH_SIZE; renderExtView(); });
    on('#extResetFilter', function(){ ui.listFilter = 'all'; ui.listQuery = ''; ui.listShown = CFG.BATCH_SIZE; renderExtView(); });
    root.querySelectorAll('[data-eflt]').forEach(function(b){ b.onclick = function(){ ui.listFilter = b.dataset.eflt; ui.listShown = CFG.BATCH_SIZE; renderExtView(); }; });
    on('#extLoadMore', function(){ ui.listShown += CFG.BATCH_SIZE; renderExtView(); });
    root.querySelectorAll('[data-espk]').forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); speakWord(b.dataset.espk, b, false); }; });
    root.querySelectorAll('[data-w-toggle]').forEach(function(r){ r.onclick = function(){ ui.expandedId = (ui.expandedId === r.dataset.wToggle) ? '' : r.dataset.wToggle; renderExtView(); }; });
    root.querySelectorAll('[data-w-fav]').forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); var w = wordById[b.dataset.wFav]; if(w){ toast(toggleWordFav(w) ? '已加入收藏' : '已取消收藏'); renderExtView(); } }; });
    root.querySelectorAll('[data-w-mast]').forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); var w = wordById[b.dataset.wMast]; if(w){ var nx = !store.prog.mastered[w.id]; setWordMastered(w, nx); toast(nx ? '已标记掌握' : '已取消掌握标记'); renderExtView(); } }; });
    on('#extExitPrac', function(){ clearLastSlash(); saveSession(); ui.page = 'home'; toast('已保留本轮进度，下次可继续'); renderExtView(); window.scrollTo(0, 0); });
    on('#extUndoSlash', undoLastSlash);
    root.querySelectorAll('[data-pmode]').forEach(function(b){ b.onclick = function(){ switchPracticeMode(b.dataset.pmode); }; });
    var playHandler = function(btn){ return function(){ var cur = store.session && store.session.queue[store.session.pos], w = cur && wordById[cur.id]; if(w){ ui.autoplayBlocked = false; renderPracticeHint(); speakWord(w.vi, btn, false); } }; };
    var pb = q('#extPlayCur'); if(pb) pb.onclick = playHandler(pb);
    var rb = q('#extReplayCur'); if(rb) rb.onclick = playHandler(rb);
    root.querySelectorAll('[data-eopt]').forEach(function(b){ b.onclick = function(){ answerOption(+b.dataset.eopt); }; });
    on('#extActSlash', doSlashWord);
    on('#extActFav', doToggleFavInPractice);
    on('#extActSkip', doSkipWord);
    on('#extActReveal', doRevealMeaning);
    on('#extNextBtn', doNextQuestion);
    on('#extSumAgain', function(){ if(ui.summaryData && ui.summaryData.source) enterSource(ui.summaryData.source, 'practice', false); });
    on('#extSumList', function(){ if(ui.summaryData && ui.summaryData.source) enterSource(ui.summaryData.source, 'list', false); });
    on('#extSumHome', function(){ ui.page = 'home'; renderExtView(); window.scrollTo(0, 0); });
  }

  function openExtCourse(){
    clearLastSlash(); ui.page = 'home';
    if(typeof window.__vaOpenExtCourse === 'function') window.__vaOpenExtCourse();
    else if(typeof window.nav === 'function') window.nav('book');
    loadIndex(false).then(function(){ if(typeof window.__vaIsExtActive === 'function' && window.__vaIsExtActive()) renderExtView(); }).catch(function(){});
  }
  function clearExtProgress(){
    clearLastSlash();
    store.prog = { v: 1, mastered: {}, favs: {}, meta: {} };
    store.session = null;
    try{ localStorage.removeItem(K_PROG); localStorage.removeItem(K_SESS); }catch(e){}
    toast('已清除扩展课程进度（不影响河大课程）');
  }

  if(typeof window.nav === 'function'){
    var origNav = window.nav;
    window.nav = function(v){
      if(v !== 'book') syncPracticeFocus(false);
      var r = origNav.apply(this, arguments);
      if(v === 'book' && typeof window.__vaIsExtActive === 'function' && window.__vaIsExtActive()) syncPracticeFocus(ui.page === 'practice');
      return r;
    };
  }
  if(typeof window.renderVocabList === 'function'){
    var origRenderVocab = window.renderVocabList;
    window.renderVocabList = function(){
      if(typeof window.__vaIsExtActive === 'function' && window.__vaIsExtActive()){
        renderExtView();
        if(!extIndex && !indexError) loadIndex(false).then(function(){ if(window.__vaIsExtActive()) renderExtView(); }).catch(function(){ if(window.__vaIsExtActive()) renderExtView(); });
        return;
      }
      syncPracticeFocus(false);
      return origRenderVocab.apply(this, arguments);
    };
  }
  if(typeof window.renderChips === 'function'){
    var origRenderChips = window.renderChips;
    window.renderChips = function(){
      if(typeof window.__vaIsExtActive === 'function' && window.__vaIsExtActive()){
        var c = document.getElementById('chips'); if(c) c.innerHTML = '';
        var m = document.getElementById('chipsMore'); if(m) m.style.display = 'none';
        return;
      }
      return origRenderChips.apply(this, arguments);
    };
  }
  if(typeof window.renderMine === 'function'){
    var origRenderMine = window.renderMine;
    window.renderMine = function(){
      var res = origRenderMine.apply(this, arguments);
      var clearBtn = document.getElementById('clearbtn');
      if(clearBtn && clearBtn.parentNode && !document.getElementById('extClearProgBtn')){
        var mCnt = Object.keys(store.prog.mastered).length, fCnt = Object.keys(store.prog.favs).length;
        var btn = document.createElement('button');
        btn.type = 'button'; btn.id = 'extClearProgBtn'; btn.className = 'btn-soft';
        btn.textContent = '清除扩展课程进度' + ((mCnt || fCnt) ? '（已斩 ' + mCnt + ' / 收藏 ' + fCnt + '）' : '');
        btn.onclick = function(){
          if(!mCnt && !fCnt && !store.session){ toast('暂无扩展课程进度可清除'); return; }
          if(typeof window.openModal === 'function'){
            window.openModal({
              title: '清除扩展课程进度？',
              desc: '将清空扩展课程的已斩词、收藏与未完成练习（不影响河内大学课程记录与错题本）。',
              confirmText: '确认清除', danger: true,
              onConfirm: function(){ clearExtProgress(); window.renderMine(); }
            });
          }else{ clearExtProgress(); window.renderMine(); }
        };
        clearBtn.parentNode.insertBefore(btn, clearBtn);
      }
      return res;
    };
  }

  loadIndex(false).then(function(){
    var bdg = document.getElementById('homeExtBadge');
    if(bdg) bdg.textContent = '共 ' + countDynamicTotal() + ' 词';
    if(typeof window.__vaIsExtActive === 'function' && window.__vaIsExtActive()) renderExtView();
  }).catch(function(){});

  window.VA_EXT_COURSE = {
    open: openExtCourse,
    render: renderExtView,
    clearProgress: clearExtProgress,
    getIndex: function(){ return extIndex; },
    getStats: function(){ return { total: countDynamicTotal(), mastered: countMasteredTotal(), favs: Object.keys(store.prog.favs).length }; }
  };
})();

;(function(){try{new MutationObserver(function(){var d=document.documentElement.dataset.theme==='dark';document.querySelectorAll('img[data-cover]').forEach(function(im){var s=d?im.dataset.coverDark:im.dataset.cover;if(s&&im.getAttribute('src')!==s)im.setAttribute('src',s);});}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});}catch(e){}})();
