/* web demo: storage that never throws, no calls to programs on the visitor's computer, first-run defaults */
(function(){var ok=true;try{var k='__t';localStorage.setItem(k,'1');localStorage.removeItem(k)}catch(e){ok=false}
if(!ok){var m={};var st={getItem:function(k){return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}};try{Object.defineProperty(window,'localStorage',{value:st,configurable:true})}catch(e){}}
/* the desktop helper and the update check do not exist here; asking for them would make the browser show a permission prompt */
var no=/^https?:\/\/(127\.0\.0\.1|localhost|0\.0\.0\.0|\[::1\])(:|\/|$)|api\.github\.com\/repos\/jake750\/Thabat\/releases/i;
function bad(u){try{u=String(u&&u.url||u);return no.test(u)&&u.indexOf(location.origin+'/')!==0}catch(e){return false}}
var f=window.fetch;window.fetch=function(u){return bad(u)?Promise.reject(new TypeError('not available in the web demo')):f.apply(this,arguments)};
var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(a,u){if(bad(u))throw new Error('not available in the web demo');return xo.apply(this,arguments)};
try{var q=(new URLSearchParams(location.search).get('lang')||'').slice(0,2);if((q==='ar'||q==='en')&&localStorage.getItem('thabat.demoLang')!==q){localStorage.setItem('thabat.demoLang',q);localStorage.setItem('thabat.demoReset','1')}
if(q)history.replaceState(null,'',location.pathname);
if(localStorage.getItem('thabat.demoReset')){localStorage.removeItem('thabat.demoReset');localStorage.removeItem('thabat.v1');try{indexedDB.deleteDatabase('thabat')}catch(e){}}
if(!localStorage.getItem('thabat.v1')){var l=localStorage.getItem('thabat.demoLang')||((navigator.language||'').slice(0,2)==='ar'?'ar':'en');localStorage.setItem('thabat.lang',l);localStorage.setItem('thabat.v1',JSON.stringify({setupDone:true,gestSeen:1,tourDone:true,welcomed:1,pageTips:{quran:1,cal:1,brief:1,boards:1,set:1},settings:{lang:l}}))}
localStorage.setItem('thabat.ptour',JSON.stringify({today:1,quran:1,cal:1,notes:1,lib:1,brief:1,boards:1}));
localStorage.setItem('thabat.ver','@VER@')}catch(e){}})();
