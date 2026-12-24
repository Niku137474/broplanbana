/* Split data.js (source of truth) into data-core.js + data/<slug>.js chunks.
 *
 * Run:  node split_data.js
 * Reads:  data.js  (never edits it)
 * Writes: data-core.js  (small tables every load needs + empty declarations)
 *         data/<slug>.js  (one chunk per destination, 100 total)
 *
 * Design (8 Dec 2026):
 * - Global names do NOT change. Core declares every chunk-filled global as
 *   an empty object; each chunk assigns ONLY its own destination's slice as
 *   properties (DESTS["Goa"] = ..., DEST_RET["Goa"] = ...). The app reads
 *   the same globals the same way; only the loader changes.
 * - DEST_JAI / DEST_ORIG stay separate in the chunks (same as data.js).
 *   The app's existing mergeRouteData() merges them into DESTS when a
 *   chunk loads (exposed as window.__bpbMergeData); it is idempotent.
 * - Core holds the small tables: POSE_TYPES, POSE_NOTES, TOOL_TIPPING,
 *   BEST_TIME, HOTEL_FOOD_RATES, and TOOL_CAPTIONS["generic"] only.
 * - Specials (Goa, Jaipur, Manali) have no DESTS entry; their chunks hold
 *   DEST_RET/LOCAL/SHOP/PHR, the NEW_* sections, BEST_TIME_MONTHS,
 *   TOOL_CAPTIONS, TOOL_OUTFIT, their SCAM_VERIFIED slice, plus the whole
 *   GOA_OTHER / JAI_OTHER / MANALI_FIRST table for that special.
 * - SCAM_VERIFIED is sliced by its "dest||item" key prefix (lowercase).
 * - Values are JSON-serialised (the data is plain JSON-safe; verified below).
 *   Chunk files are external scripts, so no </script> escaping is needed.
 *
 * Verification (runs at the end of this script):
 * - Every SCAM_VERIFIED entry maps to exactly one of the 100 destinations.
 * - Re-loads core + all 100 chunks in a fresh context and deep-compares
 *   every global against the original data.js values (pre-merge).
 * - Reports per-chunk byte + gzip sizes.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const DIR = __dirname;
const src = fs.readFileSync(path.join(DIR, 'data.js'), 'utf-8');

const getData = new Function(src + '\n; return {DESTS, DEST_JAI, DEST_ORIG, DEST_RET, DEST_LOCAL, DEST_SHOP, DEST_PHR, MANALI_FIRST, JAI_OTHER, GOA_OTHER, SCAM_VERIFIED, NEW_EVENTS, NEW_NETWORK, NEW_PHOTOS, NEW_CUSTOMS, BEST_TIME, HOTEL_FOOD_RATES, POSE_TYPES, POSE_NOTES, TOOL_CAPTIONS, BEST_TIME_MONTHS, TOOL_OUTFIT, TOOL_TIPPING, TOOL_OUTFIT_IMG, TOOL_OUTFIT_TYPE, TOOL_HONEYMOON, TOOL_FIRSTTIMER, TOOL_FAMILY, TOOL_GEMS, TOOL_ATM, TOOL_STATION, TOOL_REELS, TOOL_FOOD, PLACE_COORDS};');
const D = getData();

// Must match TO_PLACES in site-final.html (order does not matter here).
const DESTS_37 = ["Manali","Goa","Jaipur","Udaipur","Leh-Ladakh","Rishikesh","Shimla","Darjeeling","Varanasi","Agra","Amritsar","Munnar","Jodhpur","Jaisalmer","Pushkar","Mount Abu","Dharamshala","Kasol","Spiti Valley","Auli","Haridwar","Ayodhya","Mathura-Vrindavan","Mahabaleshwar","Lonavala","Ooty","Coorg","Kodaikanal","Hampi","Pondicherry","Madurai","Rameswaram","Tirupati","Gangtok","Shillong","Kaziranga","Andaman","Ujjain","Guruvayur","Sabarimala","Palani","Kanchipuram","Thanjavur","Srisailam","Bodh Gaya","Chitrakoot","Orchha","Kolhapur","Srinagar","Gulmarg","Pahalgam","Nainital","Mussoorie","Jim Corbett","Ranthambore","Gir","Rann of Kutch","Wayanad","Chikmagalur","Thekkady","Cherrapunji","Tawang","Pachmarhi","Khajuraho","Kochi","Alleppey","Kanyakumari","Gokarna","Mahabalipuram","Chhatrapati Sambhajinagar (Ajanta-Ellora)","Alibaug","Statue of Unity","Indore","Kolkata","Chennai","Hyderabad","Bengaluru","Mumbai","Delhi","Pune","Ahmedabad","Bhopal","Lucknow","Bhubaneswar","Visakhapatnam","Vijayawada","Mysuru","Omkareshwar","Dwarka","Somnath","Puri","Nashik-Trimbakeshwar","Prayagraj","Katra (Vaishno Devi)","Kedarnath","Badrinath","Gangotri-Yamunotri","Shirdi","Deoghar (Baidyanath)","Guwahati (Kamakhya)"]; // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations // gateway expansion: all destinations
// Same slugify as the HTML loader (keep in sync).
function slug(name){ return name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); }
const SPECIALS = { "Goa": "GOA_OTHER", "Jaipur": "JAI_OTHER", "Manali": "MANALI_FIRST" };
// Globals filled by chunks (declared empty in core).
const CHUNK_GLOBALS = ["DESTS","DEST_JAI","DEST_ORIG","DEST_RET","DEST_LOCAL","DEST_SHOP","DEST_PHR","MANALI_FIRST","JAI_OTHER","GOA_OTHER","SCAM_VERIFIED","NEW_EVENTS","NEW_NETWORK","NEW_PHOTOS","NEW_CUSTOMS","BEST_TIME_MONTHS","TOOL_CAPTIONS","TOOL_OUTFIT","TOOL_HONEYMOON","TOOL_FIRSTTIMER","TOOL_FAMILY","TOOL_GEMS","TOOL_ATM","TOOL_STATION","TOOL_REELS","TOOL_FOOD"];
// Globals fully in core.
const CORE_GLOBALS = ["POSE_TYPES","POSE_NOTES","TOOL_TIPPING","BEST_TIME","HOTEL_FOOD_RATES","TOOL_OUTFIT_IMG","TOOL_OUTFIT_TYPE","PLACE_COORDS"];

function jsVal(v){ return JSON.stringify(v); }
function gzLen(s){ return zlib.gzipSync(Buffer.from(s, 'utf-8')).length; }

// ---- slice SCAM_VERIFIED by destination ----
const scamByDest = {};
DESTS_37.forEach(function(d){ scamByDest[d] = {}; });
const scamUnmatched = [];
Object.keys(D.SCAM_VERIFIED).forEach(function(k){
  const prefix = k.split('||')[0];
  const dest = DESTS_37.find(function(d){ return d.toLowerCase() === prefix; });
  if(!dest){ scamUnmatched.push(k); return; }
  scamByDest[dest][k] = D.SCAM_VERIFIED[k];
});
if(scamUnmatched.length){
  console.error('ERROR: SCAM_VERIFIED entries with no matching destination:', scamUnmatched);
  process.exit(1);
}

// ---- write data-core.js ----
let core = '/* Bro Plan Bana trip data - core tables (small, needed on every load).\n   Generated from data.js by split_data.js - do not hand-edit.\n   Chunk-filled globals are declared empty here; each data/<slug>.js\n   chunk assigns its own destination\'s slice as properties. */\n';
CHUNK_GLOBALS.forEach(function(g){
  if(g === 'TOOL_CAPTIONS'){
    core += 'var TOOL_CAPTIONS=(typeof TOOL_CAPTIONS!=="undefined")?TOOL_CAPTIONS:{"generic":' + jsVal(D.TOOL_CAPTIONS.generic) + '};\n';
  } else {
    core += 'var ' + g + '=(typeof ' + g + '!=="undefined")?' + g + ':{};\n';
  }
});
CORE_GLOBALS.forEach(function(g){
  core += 'var ' + g + '=' + jsVal(D[g]) + ';\n';
});
fs.writeFileSync(path.join(DIR, 'data-core.js'), core, 'utf-8');
console.log('data-core.js: ' + Buffer.byteLength(core, 'utf-8') + ' bytes, gzip ' + gzLen(core));

// ---- write one chunk per destination ----
const outDir = path.join(DIR, 'data');
fs.mkdirSync(outDir, { recursive: true });
const chunkRows = [];
DESTS_37.forEach(function(dest){
  const s = slug(dest);
  const lines = [];
  lines.push('/* Bro Plan Bana trip data chunk: ' + dest + '. Generated from data.js by split_data.js - do not hand-edit. */');
  function put(globalName, key, value){
    if(value === undefined) return;
    lines.push(globalName + '[' + JSON.stringify(key) + ']=' + jsVal(value) + ';');
  }
  // DESTS dests (34) have route tables; specials (Goa/Jaipur/Manali) do not.
  if(D.DESTS[dest] !== undefined){
    put('DESTS', dest, D.DESTS[dest]);
    put('DEST_JAI', dest, D.DEST_JAI[dest]);
    put('DEST_ORIG', dest, D.DEST_ORIG[dest]);
  }
  put('DEST_RET', dest, D.DEST_RET[dest]);
  put('DEST_LOCAL', dest, D.DEST_LOCAL[dest]);
  put('DEST_SHOP', dest, D.DEST_SHOP[dest]);
  put('DEST_PHR', dest, D.DEST_PHR[dest]);
  Object.keys(scamByDest[dest]).forEach(function(k){ put('SCAM_VERIFIED', k, scamByDest[dest][k]); });
  put('NEW_EVENTS', dest, D.NEW_EVENTS[dest]);
  put('NEW_NETWORK', dest, D.NEW_NETWORK[dest]);
  put('NEW_PHOTOS', dest, D.NEW_PHOTOS[dest]);
  put('NEW_CUSTOMS', dest, D.NEW_CUSTOMS[dest]);
  put('BEST_TIME_MONTHS', dest, D.BEST_TIME_MONTHS[dest]);
  put('TOOL_CAPTIONS', dest, D.TOOL_CAPTIONS[dest]);
  put('TOOL_OUTFIT', dest, D.TOOL_OUTFIT[dest]);
  put('TOOL_HONEYMOON', dest, D.TOOL_HONEYMOON[dest]);
  put('TOOL_FIRSTTIMER', dest, D.TOOL_FIRSTTIMER[dest]);
  put('TOOL_FAMILY', dest, D.TOOL_FAMILY[dest]);
  put('TOOL_GEMS', dest, D.TOOL_GEMS[dest]);
  put('TOOL_ATM', dest, D.TOOL_ATM[dest]);
  put('TOOL_STATION', dest, D.TOOL_STATION[dest]);
  put('TOOL_REELS', dest, D.TOOL_REELS[dest]);
  put('TOOL_FOOD', dest, D.TOOL_FOOD[dest]);
  if(SPECIALS[dest]){
    const g = SPECIALS[dest];
    lines.push(g + '=' + jsVal(D[g]) + ';');
  }
  const text = lines.join('\n') + '\n';
  const file = path.join(outDir, 'data-' + s + '.js');
  fs.writeFileSync(file, text, 'utf-8');
  chunkRows.push({ dest, slug: s, bytes: Buffer.byteLength(text, 'utf-8'), gzip: gzLen(text), scam: Object.keys(scamByDest[dest]).length });
});

// ---- verification: reload core + all chunks, deep-compare to original ----
const coreSrc = fs.readFileSync(path.join(DIR, 'data-core.js'), 'utf-8');
let chunkSrc = '';
DESTS_37.forEach(function(dest){ chunkSrc += fs.readFileSync(path.join(outDir, 'data-' + slug(dest) + '.js'), 'utf-8') + '\n'; });
const allNames = CHUNK_GLOBALS.concat(CORE_GLOBALS);
const reload = new Function(coreSrc + '\n' + chunkSrc + '\n; return {' + allNames.join(',') + '};');
const R = reload();
let bad = [];
function deepEq(a, b, p){
  if(a === b) return;
  if(typeof a !== typeof b){ bad.push(p + ' type ' + typeof a + ' vs ' + typeof b); return; }
  if(a && b && typeof a === 'object'){
    const ka = Object.keys(a), kb = Object.keys(b);
    if(ka.length !== kb.length){ bad.push(p + ' key count ' + ka.length + ' vs ' + kb.length); return; }
    ka.forEach(function(k){ deepEq(a[k], b[k], p + '.' + k); });
    return;
  }
  bad.push(p + ' value differs');
}
// Compare chunk-filled globals (TOOL_CAPTIONS: core has generic + chunks add dests).
CHUNK_GLOBALS.forEach(function(g){
  if(g === 'TOOL_CAPTIONS'){
    // generic from core + per-dest from chunks must equal original
    deepEq(R.TOOL_CAPTIONS, D.TOOL_CAPTIONS, 'TOOL_CAPTIONS');
  } else {
    deepEq(R[g], D[g], g);
  }
});
CORE_GLOBALS.forEach(function(g){ deepEq(R[g], D[g], g); });
if(bad.length){
  console.error('VERIFY FAILED (' + bad.length + ' mismatches):');
  bad.slice(0, 20).forEach(function(b){ console.error('  ' + b); });
  process.exit(1);
}
console.log('VERIFY OK: core + 37 chunks deep-equal the original data.js globals.');

// ---- report ----
chunkRows.sort(function(a, b){ return b.bytes - a.bytes; });
console.log('\nchunk sizes (bytes / gzip):');
chunkRows.forEach(function(r){
  console.log('  ' + r.dest.padEnd(18) + ' data-' + r.slug + '.js  ' + String(r.bytes).padStart(7) + ' / ' + String(r.gzip).padStart(6) + '   scam:' + r.scam);
});
const totChunk = chunkRows.reduce(function(a, r){ return a + r.bytes; }, 0);
const totChunkGz = chunkRows.reduce(function(a, r){ return a + r.gzip; }, 0);
console.log('total chunks: ' + totChunk + ' bytes, gzip ' + totChunkGz);
console.log('core + 1 largest chunk: ' + (Buffer.byteLength(core, 'utf-8') + chunkRows[0].bytes) + ' bytes');
console.log('core + 1 median chunk: ' + (Buffer.byteLength(core, 'utf-8') + chunkRows[Math.floor(chunkRows.length/2)].bytes) + ' bytes');
